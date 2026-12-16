## Cara menghapus tag HTML

Tempel sumber HTML dari CMS, templat email, atau halaman web, atau buka berkas `.html` atau `.htm` UTF-8 lokal. Teks biasa diperbarui saat diedit. Salin ke catatan atau formulir, atau unduh berkas TXT UTF-8. Jika Anda menyalin pilihan berformat dari halaman web, gunakan [Pembersih Tempel Teks Kaya](/id/tools/rich-text-cleaner/) sebagai gantinya.

Konverter menghapus tag dan mendekode referensi karakter. Misalnya, `<p>A &amp; <strong>B</strong></p>` menjadi **A & B**. Paragraf tetap terpisah, `<br>` memulai baris baru, dan daftar mempertahankan bullet atau nomor. Tab memisahkan sel dalam tabel sederhana. Blok `<pre>` mempertahankan spasi dan baris barunya.

## Cara mempertahankan alamat tautan

Secara default, `<a href="/map">Map</a>` menjadi **Map**. Aktifkan **Sertakan URL tautan** untuk mendapatkan `Map (/map)`. Alamat relatif tetap relatif. Gambar menyertakan teks alternatifnya jika tersedia. Untuk mempertahankan judul dan penekanan sebagai format, gunakan [Konverter HTML ke Markdown](/id/tools/html-to-markdown-converter/).

## Mengapa teks dapat berbeda dari halaman web?

Browser mengurai sumber secara lokal tanpa merender halaman, menjalankan skrip, atau meminta sumber daya tertaut. Skrip, gaya, metadata dokumen, dan elemen dengan atribut `hidden` dilewati. Aturan CSS tidak dievaluasi, sehingga teks yang disembunyikan stylesheet dapat muncul. Konten yang dimuat kemudian oleh JavaScript mungkin tidak ada. Perlakukan hasil sebagai teks biasa karena contoh terkode seperti `&lt;b&gt;` menjadi `<b>` literal.
