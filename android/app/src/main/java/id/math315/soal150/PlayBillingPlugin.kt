package id.math315.soal150

import android.os.Handler
import android.os.Looper
import com.android.billingclient.api.AcknowledgePurchaseParams
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingFlowParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.PendingPurchasesParams
import com.android.billingclient.api.ProductDetails
import com.android.billingclient.api.Purchase
import com.android.billingclient.api.PurchasesUpdatedListener
import com.android.billingclient.api.QueryProductDetailsParams
import com.android.billingclient.api.QueryPurchasesParams
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.util.concurrent.atomic.AtomicBoolean
import java.util.concurrent.atomic.AtomicInteger

@CapacitorPlugin(name = "PlayBilling")
class PlayBillingPlugin : Plugin(), PurchasesUpdatedListener {

    companion object {
        const val DEFAULT_PRODUCT_ID = "premium_1bulan"
    }

    @Volatile
    private var billingClient: BillingClient? = null

    @Volatile
    private var pendingPurchaseCall: PluginCall? = null

    private val mainHandler = Handler(Looper.getMainLooper())

    override fun handleOnDestroy() {
        pendingPurchaseCall = null
        try {
            billingClient?.endConnection()
        } catch (_: Exception) {
        }
        billingClient = null
        super.handleOnDestroy()
    }

    private fun getOrCreateClient(): BillingClient {
        billingClient?.let { return it }
        synchronized(this) {
            billingClient?.let { return it }
            val pendingParams = PendingPurchasesParams.newBuilder()
                .enableOneTimeProducts()
                .build()
            val client = BillingClient.newBuilder(context)
                .setListener(this)
                .enablePendingPurchases(pendingParams)
                .build()
            billingClient = client
            return client
        }
    }

    private fun ensureConnected(
        onReady: (BillingClient) -> Unit,
        onError: (String) -> Unit
    ) {
        if (!BuildConfig.IS_PLAY_STORE) {
            onError("Google Play Billing hanya tersedia pada build Google Play.")
            return
        }

        val client = getOrCreateClient()
        if (client.isReady) {
            onReady(client)
            return
        }

        val settled = AtomicBoolean(false)
        client.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(billingResult: BillingResult) {
                if (!settled.compareAndSet(false, true)) return
                if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                    onReady(client)
                } else {
                    onError(formatBillingError("Gagal terhubung ke Google Play Billing", billingResult))
                }
            }

            override fun onBillingServiceDisconnected() {
                if (settled.compareAndSet(false, true)) {
                    onError("Layanan Google Play Billing terputus. Silakan coba lagi.")
                }
            }
        })
    }

    private fun querySingleProduct(
        client: BillingClient,
        productId: String,
        requestedType: String,
        onSuccess: (ProductDetails) -> Unit,
        onNotFound: (String) -> Unit
    ) {
        val typesToQuery = when (requestedType.lowercase()) {
            BillingClient.ProductType.SUBS -> listOf(BillingClient.ProductType.SUBS)
            BillingClient.ProductType.INAPP -> listOf(BillingClient.ProductType.INAPP)
            else -> listOf(BillingClient.ProductType.SUBS, BillingClient.ProductType.INAPP)
        }

        fun tryIndex(index: Int, lastError: String?) {
            if (index >= typesToQuery.size) {
                onNotFound(lastError ?: "Produk '$productId' tidak ditemukan di Google Play Console.")
                return
            }

            val currentType = typesToQuery[index]
            val product = QueryProductDetailsParams.Product.newBuilder()
                .setProductId(productId)
                .setProductType(currentType)
                .build()
            val params = QueryProductDetailsParams.newBuilder()
                .setProductList(listOf(product))
                .build()

            client.queryProductDetailsAsync(params) { result, detailsList ->
                if (result.responseCode == BillingClient.BillingResponseCode.OK && detailsList.isNotEmpty()) {
                    onSuccess(detailsList[0])
                } else {
                    val err = if (result.responseCode != BillingClient.BillingResponseCode.OK) {
                        formatBillingError("Gagal memuat produk '$productId'", result)
                    } else {
                        "Produk '$productId' belum tersedia di Google Play."
                    }
                    tryIndex(index + 1, err)
                }
            }
        }

        tryIndex(0, null)
    }

    private fun productDetailsToJson(details: ProductDetails): JSObject {
        val obj = JSObject()
        obj.put("productId", details.productId)
        obj.put("productType", details.productType)
        obj.put("title", details.title)
        obj.put("name", details.name)
        obj.put("description", details.description)

        if (details.productType == BillingClient.ProductType.SUBS) {
            val offer = details.subscriptionOfferDetails?.firstOrNull()
            val phase = offer?.pricingPhases?.pricingPhaseList?.firstOrNull()
            obj.put("offerToken", offer?.offerToken ?: "")
            obj.put("basePlanId", offer?.basePlanId ?: "")
            obj.put("formattedPrice", phase?.formattedPrice ?: "")
            obj.put("priceAmountMicros", phase?.priceAmountMicros ?: 0L)
            obj.put("priceCurrencyCode", phase?.priceCurrencyCode ?: "IDR")
            obj.put("billingPeriod", phase?.billingPeriod ?: "P1M")
        } else {
            val oneTime = details.oneTimePurchaseOfferDetails
            obj.put("formattedPrice", oneTime?.formattedPrice ?: "")
            obj.put("priceAmountMicros", oneTime?.priceAmountMicros ?: 0L)
            obj.put("priceCurrencyCode", oneTime?.priceCurrencyCode ?: "IDR")
        }
        return obj
    }

    private fun purchaseToJson(
        purchase: Purchase,
        acknowledged: Boolean,
        productType: String? = null
    ): JSObject {
        val obj = JSObject()
        val idsArray = JSArray()
        purchase.products.forEach { idsArray.put(it) }

        obj.put("productId", purchase.products.firstOrNull() ?: "")
        obj.put("products", idsArray)
        obj.put("productType", productType ?: "")
        obj.put("orderId", purchase.orderId ?: "")
        obj.put("purchaseToken", purchase.purchaseToken)
        obj.put("purchaseTime", purchase.purchaseTime)
        obj.put("purchaseState", purchase.purchaseState)
        obj.put("acknowledged", acknowledged)
        obj.put("autoRenewing", purchase.isAutoRenewing)
        return obj
    }

    private fun acknowledgeIfNeeded(
        client: BillingClient,
        purchase: Purchase,
        onComplete: (Boolean) -> Unit
    ) {
        if (purchase.isAcknowledged) {
            onComplete(true)
            return
        }
        val params = AcknowledgePurchaseParams.newBuilder()
            .setPurchaseToken(purchase.purchaseToken)
            .build()
        client.acknowledgePurchase(params) { result ->
            onComplete(result.responseCode == BillingClient.BillingResponseCode.OK)
        }
    }

    private fun collectActivePurchases(
        client: BillingClient,
        onDone: (List<JSObject>) -> Unit
    ) {
        val allTypes = listOf(BillingClient.ProductType.SUBS, BillingClient.ProductType.INAPP)
        val collected = mutableListOf<Pair<Purchase, String>>()
        val remainingTypes = AtomicInteger(allTypes.size)

        fun finishCollecting() {
            if (collected.isEmpty()) {
                onDone(emptyList())
                return
            }
            val results = mutableListOf<JSObject>()
            val remainingAck = AtomicInteger(collected.size)
            for ((purchase, type) in collected) {
                acknowledgeIfNeeded(client, purchase) { ackOk ->
                    synchronized(results) {
                        results.add(purchaseToJson(purchase, ackOk, type))
                    }
                    if (remainingAck.decrementAndGet() == 0) {
                        onDone(results)
                    }
                }
            }
        }

        for (type in allTypes) {
            val params = QueryPurchasesParams.newBuilder()
                .setProductType(type)
                .build()
            client.queryPurchasesAsync(params) { result, purchases ->
                if (result.responseCode == BillingClient.BillingResponseCode.OK) {
                    synchronized(collected) {
                        purchases.filter { it.purchaseState == Purchase.PurchaseState.PURCHASED }
                            .forEach { collected.add(it to type) }
                    }
                }
                if (remainingTypes.decrementAndGet() == 0) {
                    finishCollecting()
                }
            }
        }
    }

    private fun formatBillingError(prefix: String, result: BillingResult): String {
        val reason = when (result.responseCode) {
            BillingClient.BillingResponseCode.BILLING_UNAVAILABLE ->
                "Google Play Billing tidak tersedia di perangkat ini (pastikan akun Google Play aktif)."
            BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE,
            BillingClient.BillingResponseCode.NETWORK_ERROR ->
                "Koneksi ke Google Play bermasalah. Periksa internet Anda."
            BillingClient.BillingResponseCode.ITEM_UNAVAILABLE ->
                "Produk langganan belum tersedia di Google Play."
            BillingClient.BillingResponseCode.DEVELOPER_ERROR ->
                "Konfigurasi produk Google Play belum sesuai."
            BillingClient.BillingResponseCode.ERROR ->
                "Terjadi kesalahan pada layanan Google Play."
            else -> result.debugMessage.ifBlank { "Kode ${result.responseCode}" }
        }
        return "$prefix: $reason"
    }

    @PluginMethod
    fun isAvailable(call: PluginCall) {
        if (!BuildConfig.IS_PLAY_STORE) {
            val res = JSObject()
            res.put("isPlayStore", false)
            res.put("available", false)
            res.put("reason", "Varian aplikasi bukan Google Play")
            call.resolve(res)
            return
        }

        ensureConnected(
            onReady = {
                val res = JSObject()
                res.put("isPlayStore", true)
                res.put("available", true)
                call.resolve(res)
            },
            onError = { err ->
                val res = JSObject()
                res.put("isPlayStore", true)
                res.put("available", false)
                res.put("reason", err)
                call.resolve(res)
            }
        )
    }

    @PluginMethod
    fun getProductDetails(call: PluginCall) {
        val productId = call.getString("productId")?.takeIf { it.isNotBlank() } ?: DEFAULT_PRODUCT_ID
        val productType = call.getString("productType")?.takeIf { it.isNotBlank() } ?: "auto"

        ensureConnected(
            onReady = { client ->
                querySingleProduct(
                    client = client,
                    productId = productId,
                    requestedType = productType,
                    onSuccess = { details ->
                        call.resolve(productDetailsToJson(details))
                    },
                    onNotFound = { err ->
                        call.reject(err)
                    }
                )
            },
            onError = { err ->
                call.reject(err)
            }
        )
    }

    @PluginMethod
    fun launchPurchase(call: PluginCall) {
        if (!BuildConfig.IS_PLAY_STORE) {
            call.reject("Pembelian Google Play hanya tersedia pada aplikasi Play Store.")
            return
        }
        if (pendingPurchaseCall != null) {
            call.reject("Pembelian lain sedang berlangsung. Harap tunggu sebentar.")
            return
        }

        val productId = call.getString("productId")?.takeIf { it.isNotBlank() } ?: DEFAULT_PRODUCT_ID
        val productType = call.getString("productType")?.takeIf { it.isNotBlank() } ?: "auto"
        val uid = call.getString("uid") ?: ""

        ensureConnected(
            onReady = { client ->
                querySingleProduct(
                    client = client,
                    productId = productId,
                    requestedType = productType,
                    onSuccess = { details ->
                        val productParamsBuilder = BillingFlowParams.ProductDetailsParams.newBuilder()
                            .setProductDetails(details)

                        if (details.productType == BillingClient.ProductType.SUBS) {
                            val offerToken = details.subscriptionOfferDetails?.firstOrNull()?.offerToken
                            if (offerToken.isNullOrBlank()) {
                                call.reject("Paket langganan '$productId' belum memiliki Base Plan aktif di Play Console.")
                                return@querySingleProduct
                            }
                            productParamsBuilder.setOfferToken(offerToken)
                        }

                        val flowBuilder = BillingFlowParams.newBuilder()
                            .setProductDetailsParamsList(listOf(productParamsBuilder.build()))

                        if (uid.isNotBlank()) {
                            flowBuilder.setObfuscatedAccountId(uid)
                        }

                        mainHandler.post {
                            val currentActivity = activity
                            if (currentActivity == null || currentActivity.isFinishing) {
                                call.reject("Aktivitas aplikasi tidak tersedia untuk membuka Google Play.")
                                return@post
                            }
                            pendingPurchaseCall = call
                            val launchResult = client.launchBillingFlow(currentActivity, flowBuilder.build())
                            if (launchResult.responseCode != BillingClient.BillingResponseCode.OK) {
                                pendingPurchaseCall = null
                                call.reject(formatBillingError("Gagal membuka halaman pembayaran Google Play", launchResult))
                            }
                        }
                    },
                    onNotFound = { err ->
                        call.reject(err)
                    }
                )
            },
            onError = { err ->
                call.reject(err)
            }
        )
    }

    @PluginMethod
    fun queryPurchases(call: PluginCall) {
        if (!BuildConfig.IS_PLAY_STORE) {
            val res = JSObject()
            res.put("hasActivePremium", false)
            res.put("purchases", JSArray())
            call.resolve(res)
            return
        }

        ensureConnected(
            onReady = { client ->
                collectActivePurchases(client) { items ->
                    val arr = JSArray()
                    items.forEach { arr.put(it) }
                    val res = JSObject()
                    res.put("hasActivePremium", items.isNotEmpty())
                    res.put("purchases", arr)
                    call.resolve(res)
                }
            },
            onError = { err ->
                call.reject(err)
            }
        )
    }

    override fun onPurchasesUpdated(
        billingResult: BillingResult,
        purchases: MutableList<Purchase>?
    ) {
        val activeCall = pendingPurchaseCall
        pendingPurchaseCall = null

        when (billingResult.responseCode) {
            BillingClient.BillingResponseCode.OK -> {
                val list = purchases ?: emptyList()
                val purchasedItem = list.firstOrNull { it.purchaseState == Purchase.PurchaseState.PURCHASED }
                if (purchasedItem != null) {
                    val client = getOrCreateClient()
                    acknowledgeIfNeeded(client, purchasedItem) { ackOk ->
                        val res = purchaseToJson(purchasedItem, ackOk)
                        res.put("status", "purchased")
                        notifyListeners("purchaseUpdated", res)
                        activeCall?.resolve(res)
                    }
                    return
                }

                val pendingItem = list.firstOrNull { it.purchaseState == Purchase.PurchaseState.PENDING }
                if (pendingItem != null) {
                    val res = purchaseToJson(pendingItem, false)
                    res.put("status", "pending")
                    notifyListeners("purchaseUpdated", res)
                    activeCall?.resolve(res)
                    return
                }

                activeCall?.reject("Transaksi tidak menghasilkan pembelian aktif.")
            }

            BillingClient.BillingResponseCode.USER_CANCELED -> {
                val res = JSObject()
                res.put("status", "cancelled")
                activeCall?.resolve(res)
            }

            BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED -> {
                val client = getOrCreateClient()
                collectActivePurchases(client) { items ->
                    val first = items.firstOrNull()
                    if (first != null) {
                        first.put("status", "already_owned")
                        notifyListeners("purchaseUpdated", first)
                        activeCall?.resolve(first)
                    } else {
                        val res = JSObject()
                        res.put("status", "already_owned")
                        activeCall?.resolve(res)
                    }
                }
            }

            else -> {
                activeCall?.reject(formatBillingError("Pembayaran Google Play gagal", billingResult))
            }
        }
    }
}
