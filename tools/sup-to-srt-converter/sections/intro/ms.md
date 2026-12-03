## Tukar sari kata Blu-ray SUP atau PGS kepada SRT dengan OCR

1. Buka fail `.sup` atau `.pgs` berasingan yang dieksport daripada trek sari kata Blu-ray. Alat ini membaca imej dan kod masa pada peranti anda.
2. Pilih bahasa yang dipaparkan dalam imej, kemudian pilih **Kenal pasti teks**. Pelayar memuatkan enjin OCR dan data bahasa, kemudian memproses imej pada peranti anda.
3. Gunakan **Sebelumnya**, **Seterusnya** atau **Pergi ke sari kata** untuk menyemak setiap imej dan membetulkan teks. Pilih **Muat turun SRT** untuk menyimpan sari kata yang telah disemak dengan masa paparan asal.

## Mengapa sari kata PGS memerlukan pengecaman teks?

PGS menyimpan setiap sari kata sebagai imej peta bit. Perkataan kelihatan dalam imej, tetapi tiada data aksara yang boleh disalin ke fail SRT. OCR membaca huruf daripada setiap imej. Semak ejaan, tanda baca dan pemisah baris, terutama untuk teks dengan gaya hiasan, papan tanda dan kredit. Anda boleh menaip sendiri sari kata yang tidak dikesan oleh OCR. Menjalankan OCR sekali lagi akan mengisi entri kosong dan mengekalkan teks sedia ada.

## Apakah yang berlaku pada masa paparan sari kata?

Penukar menggunakan masa imej mula dipaparkan dan masa imej hilang dalam fail asal. Masa ini ditulis ke dalam SRT dengan ketepatan milisaat. Contohnya, imej yang dipaparkan dari `00:00:01,023` hingga `00:00:03,017` mengekalkan julat masa yang sama dalam SRT yang dieksport. Sari kata tanpa teks atau masa tamat dilangkau. SRT menyimpan teks dan cap masa, jadi kedudukan imej, warna dan gaya huruf tidak dikekalkan.
