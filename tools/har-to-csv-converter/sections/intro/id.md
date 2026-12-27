## Buka file HAR di Excel atau Google Sheets

Buka panel Jaringan di alat developer browser. Muat ulang halaman atau ulangi tindakan yang ingin diukur, lalu ekspor rekaman sebagai file HAR. Gunakan opsi ekspor yang dibersihkan jika tersedia. Letakkan file di sini, periksa pratinjau, lalu unduh CSV UTF-8. Pilih koma sebagai pemisah saat mengimpornya ke spreadsheet.

HAR (HTTP Archive) menyimpan permintaan jaringan sebagai JSON bersarang. Setiap item di `log.entries` menjadi satu baris CSV sesuai urutan aslinya. Permintaan berulang dan pengalihan tetap terpisah. Batasnya adalah 20 MiB dan 20000 permintaan.

## Temukan permintaan yang lambat atau besar

Urutkan `duration_ms` dari terbesar ke terkecil untuk menemukan permintaan paling lambat. Untuk membandingkan lalu lintas, jumlahkan nilai `transfer_bytes` yang tersedia untuk setiap `host`. Misalnya, jika permintaan memakan 850 ms dan `wait_ms` bernilai 700, sebagian besar waktu digunakan untuk menunggu respons dimulai.

- **Waktu**. Kolom fase menggunakan milidetik. Waktu TLS di `ssl_ms` termasuk dalam `connect_ms`, sehingga menjumlahkan keduanya menghitungnya dua kali. Permintaan dapat tumpang tindih, sehingga menjumlahkan durasinya dapat melebihkan waktu pemuatan halaman.
- **Ukuran**. `body_bytes` mengukur isi respons yang tercatat dan `content_bytes` ukurannya setelah didekode. `transfer_bytes` tersedia jika browser mencatat `_transferSize`. Pengukuran yang hilang dan nilai pengganti negatif dibiarkan kosong. Nol tetap nol.
- **Status**. Status 0 berarti tidak ada status respons HTTP yang tercatat. Gunakan [Penganalisis Jaringan HAR](../har-analyzer/) untuk memeriksa permintaan pada waterfall.

## Data yang tidak disertakan dalam CSV

Ekspor tidak menyertakan header, cookie, isi permintaan dan respons, kredensial URL, string kueri, serta fragmen. Host dan jalur hanya diisi untuk URL HTTP dan HTTPS yang valid. Jalur masih dapat berisi nama atau ID akun. Periksa CSV sebelum membagikannya. Apostrof di awal melindungi teks yang mungkin ditafsirkan sebagai rumus oleh spreadsheet.

Untuk membagikan rekaman dalam format HAR, gunakan [Pembersih File HAR](../har-sanitizer/). Untuk membandingkan dua pemuatan halaman, gunakan [Bandingkan File HAR](../har-compare/).
