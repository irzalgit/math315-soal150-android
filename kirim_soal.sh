#!/data/data/com.termux/files/usr/bin/bash
# =====================================================================
# kirim_soal.sh - kirim soal_smp.js ke Firebase Realtime Database (/soal_smp)
#
# Pemakaian (di folder yang sama dengan soal_smp.js dan serviceAccountKey.json):
#   bash kirim_soal.sh            -> cek, tampilkan versi, tanya, lalu kirim
#   DRY_RUN=1 bash kirim_soal.sh  -> hanya uji (konversi + tanda tangan), TIDAK mengirim
#
# Perlu: jq, curl, openssl   (Termux: pkg install jq curl openssl-tool)
# =====================================================================
set -euo pipefail
cd "$(dirname "$0")"

DB="https://math314-app-default-rtdb.firebaseio.com"
KEY="serviceAccountKey.json"
FILE="soal_smp.js"
OUT="soal_smp.json"

for c in jq curl openssl; do
  command -v "$c" >/dev/null 2>&1 || { echo "Perlu '$c'. Pasang dulu, lalu ulangi."; exit 1; }
done
[ -f "$FILE" ] || { echo "File $FILE tidak ditemukan di folder ini."; exit 1; }

# 1. soal_smp.js -> JSON (isi setelah 'window.SOAL_SMP=' adalah JSON murni)
sed -n '/^window\.SOAL_SMP=/,$p' "$FILE" \
  | sed '1s/^window\.SOAL_SMP=//' \
  | sed '$s/;[[:space:]]*$//' \
  | jq -c . > "$OUT" 2>/dev/null \
  || { echo "GAGAL: isi $FILE bukan JSON yang valid (cek koma, tanda kutip, kurung)."; exit 1; }

# 2. validasi isi sebelum dikirim
jq -e '(.versi|type=="string") and (.diperbarui|type=="string") and (.soal|length>0)
  and ([.soal[]|.no]|unique|length)==(.soal|length)
  and all(.soal[]; (.no|type=="number") and (.tipe=="PG" or .tipe=="MCMA" or .tipe=="KAT")
        and (.opsi|length>0) and (.langkah|length>0) and (.jawaban|type=="string"))' "$OUT" >/dev/null \
  || { echo "GAGAL: ada soal yang tidak lengkap atau nomor 'no' ganda. Periksa $FILE."; exit 1; }
BARU=$(jq -r .versi "$OUT")
JML=$(jq '.soal|length' "$OUT")
echo "File lokal : versi $BARU, $JML soal"

# 3. token akses dari service account (tanpa library tambahan)
[ -f "$KEY" ] || { echo "$KEY tidak ditemukan. Unduh dari Firebase Console > Project settings > Service accounts."; exit 1; }
b64(){ openssl base64 -A | tr '+/' '-_' | tr -d '='; }
NOW=$(date +%s)
HDR='{"alg":"RS256","typ":"JWT"}'
CLAIM=$(jq -nc --arg iss "$(jq -r .client_email "$KEY")" --argjson iat "$NOW" \
  '{iss:$iss,scope:"https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email",aud:"https://oauth2.googleapis.com/token",iat:$iat,exp:($iat+3600)}')
UNSIGNED="$(printf %s "$HDR" | b64).$(printf %s "$CLAIM" | b64)"
PEM=$(mktemp); trap 'rm -f "$PEM" "$PEM.pub" "$PEM.sig"' EXIT
jq -r .private_key "$KEY" > "$PEM"; chmod 600 "$PEM"
printf %s "$UNSIGNED" | openssl dgst -sha256 -sign "$PEM" -out "$PEM.sig"
SIG=$(b64 < "$PEM.sig")

if [ "${DRY_RUN:-}" = "1" ]; then
  openssl pkey -in "$PEM" -pubout -out "$PEM.pub"
  printf %s "$UNSIGNED" | openssl dgst -sha256 -verify "$PEM.pub" -signature "$PEM.sig" >/dev/null \
    && echo "UJI: konversi JSON dan tanda tangan token OK. Tidak ada yang dikirim." \
    || { echo "UJI GAGAL: tanda tangan tidak cocok dengan kunci."; exit 1; }
  exit 0
fi

TOKEN=$(curl -s -d grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer -d assertion="$UNSIGNED.$SIG" \
  https://oauth2.googleapis.com/token | jq -r '.access_token // empty')
[ -n "$TOKEN" ] || { echo "GAGAL mengambil token. Periksa serviceAccountKey.json dan koneksi internet."; exit 1; }

# 4. bandingkan dengan versi yang sudah online
LAMA=$(curl -s "$DB/soal_smp/versi.json?access_token=$TOKEN" | jq -r '. // "(belum ada)"')
echo "Versi online: $LAMA"
if [ "$LAMA" != "(belum ada)" ] && { [ "$BARU" = "$LAMA" ] || [ "$(printf '%s\n%s\n' "$LAMA" "$BARU" | sort -V | tail -1)" != "$BARU" ]; }; then
  echo "PERINGATAN: versi lokal ($BARU) TIDAK lebih besar dari versi online ($LAMA)."
  echo "Siswa tidak akan menerima pembaruan ini. Naikkan 'versi' di $FILE (mis. tambah nomor di belakang)."
fi
read -r -p "Kirim $JML soal (versi $BARU) ke Firebase? (y/n) " J
[ "$J" = "y" ] || { echo "Dibatalkan."; exit 0; }

# 5. kirim (PUT menimpa seluruh /soal_smp sekaligus, jadi siswa tidak menerima data setengah jadi)
HASIL=$(curl -s -X PUT -H 'Content-Type: application/json' -d @"$OUT" "$DB/soal_smp.json?access_token=$TOKEN")
if echo "$HASIL" | jq -e '.versi' >/dev/null 2>&1; then
  echo "BERHASIL. Online sekarang: versi $(echo "$HASIL" | jq -r .versi), $(echo "$HASIL" | jq '.soal|length') soal."
else
  echo "GAGAL mengirim: $HASIL"; exit 1
fi

# --------------------------------------------------------------------
# ATURAN DATABASE (Firebase Console > Realtime Database > Rules).
# GABUNGKAN ke aturan yang sudah ada (jangan diganti total), tambahkan blok ini:
#
#   "soal_smp": { ".read": true, ".write": false }
#
# Siswa hanya boleh membaca; penulisan hanya lewat service account (skrip ini),
# yang tidak terkena aturan. Catatan: ".read": true berarti siapa pun yang tahu
# alamatnya bisa membaca soal. Jika soal tertentu hanya untuk user premium,
# jangan pakai aturan ini; gunakan ".read": "auth != null" dan login Firebase.
# --------------------------------------------------------------------
