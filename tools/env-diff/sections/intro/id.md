## Cara membandingkan dua file .env

Di setiap panel, pilih file dari perangkat Anda atau tempel isinya. Gunakan `.env.example` sebagai A dan file yang ingin diperiksa sebagai B. Daftar **Hanya di A** menunjukkan variabel yang tidak ada di B. Daftar **Hanya di B** menunjukkan kunci tambahan yang mungkin perlu Anda dokumentasikan. Tukar posisi file untuk membalik arah perbandingan.

Misalnya, jika A berisi `PORT=3000` dan `LOG_LEVEL=info`, sedangkan B berisi `PORT=8080` dan `DEBUG=false`, laporan akan menampilkan `LOG_LEVEL` hanya di A, `DEBUG` hanya di B, dan `PORT` dalam daftar nilai berbeda. Variabel dengan nilai kosong seperti `TOKEN=` tetap dianggap sudah didefinisikan.

## Apa yang dianggap berbeda?

Nama variabel membedakan huruf besar dan kecil. Urutan, komentar, dan penggunaan tanda kutip yang menghasilkan nilai yang sama tidak memengaruhi hasil. Pengurai menerima awalan opsional `export` dan nilai yang mencakup beberapa baris dalam tanda kutip. Gunakan huruf (A–Z, a–z), angka (0–9), dan garis bawah untuk nama variabel. Awali nama dengan huruf atau garis bawah. Apit nilai dengan tanda kutip jika `#` merupakan bagian dari nilai. Jika nama berulang, alat ini menggunakan nilai yang terakhir ditetapkan. Perbaiki baris yang tidak valid di editor Anda, lalu muat ulang file.

Nilai dibandingkan sebagai string, sehingga `001` berbeda dari `1`. Referensi seperti `${HOST}` tetap seperti yang ditulis. Alat ini tidak menjalankan perintah shell. Periksa aturan ekspansi variabel dan karakter escape pada pemuat yang Anda gunakan. [Konverter .env](/id/tools/env-converter/) menggunakan pengurai yang sama untuk konversi ke JSON dan YAML.

## Membagikan laporan konfigurasi

Alat ini membaca kedua input di browser Anda. Nilai disembunyikan dan tidak disertakan dalam laporan yang disalin. Nama variabel saja bisa mengungkap layanan internal, jadi periksa laporan sebelum membagikannya. Bersihkan kedua input setelah selesai. Jika komentar dan pemformatan juga penting, gunakan [Pembanding Teks](/id/tools/text-diff/) untuk memeriksa file yang tidak berisi informasi sensitif baris demi baris.
