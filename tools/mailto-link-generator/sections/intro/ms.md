## Cara mencipta pautan e-mel

Masukkan alamat penerima seperti `hello@example.com`. Tambahkan subjek atau mesej dalam teks biasa untuk menyediakan draf bagi pengirim. Pisahkan beberapa alamat dengan koma. Biarkan ruang penerima kosong jika anda ingin menyediakan templat yang boleh digunakan semula.

- **Pautan mailto** boleh ditampal dalam medan URL pada penyunting laman web, butang atau tandatangan e-mel. Contohnya, `mailto:hello@example.com?subject=Order%20status` mengisi alamat penerima dan subjek “Order status” (status pesanan).
- **Kod HTML** boleh ditampal dalam kod sumber HTML halaman. Pilih teks pautan yang dipaparkan seperti “Tanya tentang pesanan”. Teks ini tidak muncul dalam e-mel.

## Ruang, aksara khas dan baris baharu

Dalam URL mailto, ruang menjadi `%20`, tanda tambah menjadi `%2B` dan baris baharu menjadi `%0D%0A`. Masukkan teks asal sekali sahaja. Contohnya, `A & B` menjadi `A%20%26%20B`. Versi HTML menggunakan `&amp;` antara medan supaya pelayar membaca URL dengan betul. Gunakan [Pengekod/Penyahkod Komponen URL](/ms/tools/url-component-encoder-decoder/) untuk menyemak satu nilai yang telah dikodkan.

## Apakah yang berlaku apabila pautan dibuka?

Aplikasi e-mel yang telah disediakan boleh membuka draf yang boleh disunting. Pengirim menyemak draf dan memutuskan sama ada hendak menghantarnya. Sesetengah aplikasi mengabaikan Sk atau Skt, memendekkan draf yang panjang atau memerlukan aplikasi e-mel lalai. Tulis mesej ringkas dan uji pautan pada peranti yang akan digunakan. Pautan mailto standard tidak menyokong lampiran.

Semua medan boleh dibaca dalam pautan, termasuk Skt (Bcc). Jangan sertakan alamat peribadi atau maklumat sulit dalam pautan awam. Alat ini menerima alamat e-mel ASCII biasa tanpa nama paparan. [Pengesah e-mel](/ms/tools/email-validator/) boleh menyemak format alamat tetapi tidak dapat mengesahkan kewujudan peti mel.
