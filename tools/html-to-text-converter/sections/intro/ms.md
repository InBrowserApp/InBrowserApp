## Cara membuang tag HTML

Tampal sumber HTML daripada CMS, templat e-mel atau halaman web, atau buka fail `.html` atau `.htm` UTF-8 setempat. Teks biasa dikemas kini semasa anda mengedit. Salin ke nota atau borang, atau muat turun fail TXT UTF-8. Jika anda menyalin pilihan berformat daripada halaman web, gunakan [Pembersih Tampalan Teks Kaya](/ms/tools/rich-text-cleaner/) sebaliknya.

Penukar membuang tag dan menyahkod rujukan aksara. Contohnya, `<p>A &amp; <strong>B</strong></p>` menjadi **A & B**. Perenggan kekal berasingan, `<br>` memulakan baris baharu dan senarai mengekalkan butir atau nombor. Tab memisahkan sel dalam jadual ringkas. Blok `<pre>` mengekalkan ruang dan pemisah barisnya.

## Cara mengekalkan alamat pautan

Secara lalai, `<a href="/map">Map</a>` menjadi **Map**. Hidupkan **Sertakan URL pautan** untuk mendapat `Map (/map)`. Alamat relatif kekal relatif. Imej menyumbangkan teks alternatif apabila tersedia. Untuk mengekalkan tajuk dan penegasan sebagai pemformatan, gunakan [Penukar HTML kepada Markdown](/ms/tools/html-to-markdown-converter/).

## Mengapa teks boleh berbeza daripada halaman web?

Pelayar menghuraikan sumber secara setempat tanpa merender halaman, menjalankan skrip atau meminta sumber terpaut. Ia melangkau skrip, gaya, metadata dokumen dan elemen yang ditandai atribut `hidden`. Peraturan CSS tidak dinilai, jadi teks yang disembunyikan oleh helaian gaya boleh muncul. Kandungan yang dimuatkan kemudian oleh JavaScript mungkin tiada. Anggap hasil sebagai teks biasa kerana contoh berkod seperti `&lt;b&gt;` menjadi `<b>` secara literal.
