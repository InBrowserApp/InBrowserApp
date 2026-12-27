## Buka fail HAR dalam Excel atau Google Sheets

Buka panel Rangkaian dalam alat pembangun pelayar. Muat semula halaman atau ulangi tindakan yang ingin diukur, kemudian eksport rakaman sebagai fail HAR. Gunakan pilihan eksport yang dibersihkan jika tersedia. Letakkan fail di sini, semak pratonton dan muat turun CSV UTF-8. Pilih koma sebagai pemisah semasa mengimport ke hamparan.

HAR (HTTP Archive) menyimpan permintaan rangkaian sebagai JSON bersarang. Setiap item dalam `log.entries` menjadi satu baris CSV mengikut urutan asal. Permintaan berulang dan pengalihan kekal berasingan. Hadnya ialah 20 MiB dan 20000 permintaan.

## Cari permintaan yang perlahan atau besar

Isih `duration_ms` mengikut tertib menurun untuk mencari permintaan paling perlahan. Untuk membandingkan trafik, jumlahkan nilai `transfer_bytes` yang tersedia bagi setiap `host`. Contohnya, jika permintaan mengambil 850 ms dan `wait_ms` ialah 700, kebanyakan masa digunakan untuk menunggu respons bermula.

- **Masa**. Lajur fasa menggunakan milisaat. Masa TLS dalam `ssl_ms` termasuk dalam `connect_ms`, jadi menambah kedua-duanya akan mengiranya dua kali. Permintaan boleh bertindih, jadi jumlah tempohnya mungkin melebihkan masa pemuatan halaman.
- **Saiz**. `body_bytes` mengukur badan respons yang direkodkan dan `content_bytes` saiznya selepas dinyahkod. `transfer_bytes` tersedia apabila pelayar merekodkan `_transferSize`. Pengukuran yang tiada dan pemegang tempat negatif dibiarkan kosong. Sifar kekal sifar.
- **Status**. Status 0 bermakna tiada status respons HTTP direkodkan. Gunakan [Penganalisis Rangkaian HAR](../har-analyzer/) untuk memeriksa permintaan pada carta air terjun.

## Kandungan yang ditinggalkan daripada CSV

Eksport tidak menyertakan pengepala, kuki, badan permintaan dan respons, kelayakan URL, rentetan pertanyaan dan fragmen. Hos dan laluan hanya diisi untuk URL HTTP dan HTTPS yang sah. Laluan masih boleh mengandungi nama atau ID akaun. Semak CSV sebelum berkongsi. Apostrof di awal melindungi teks yang mungkin ditafsirkan sebagai formula oleh perisian hamparan.

Untuk berkongsi rakaman dalam format HAR, gunakan [Pembersih Fail HAR](../har-sanitizer/). Untuk membandingkan dua pemuatan halaman, gunakan [Bandingkan Fail HAR](../har-compare/).
