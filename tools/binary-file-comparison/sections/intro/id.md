## Cara membandingkan dua berkas biner

Pilih kedua berkas dan klik **Bandingkan berkas**. Alat ini dapat digunakan untuk arsip, citra firmware, data yang diekspor, dan berkas lainnya. Alat membaca posisi byte yang bersesuaian secara bertahap dan menghitung setiap perbedaan. Kedua berkas dibaca di peramban dan tetap berada di perangkat Anda.

## Membaca offset dan byte heksadesimal

Offset dihitung dari nol pada awal setiap berkas. Misalnya, `0x00000010` adalah offset 16, yaitu byte ketujuh belas. Jika posisi yang sama berisi `7F` pada berkas pertama dan `80` pada berkas kedua, itu dihitung sebagai satu posisi byte yang berbeda. Tabel menampilkan hingga 64 perbedaan pertama secara berurutan, sedangkan total mencakup semua posisi yang berbeda.

## Membandingkan berkas dengan panjang berbeda

Jika satu berkas lebih pendek, tabel menampilkan **Akhir berkas** pada posisi yang tidak dicapainya. Jika berkas 100 byte identik dengan 100 byte pertama berkas 104 byte, perbedaan pertama berada pada offset 100 dan totalnya empat perbedaan. Perbandingan menggunakan offset yang bersesuaian, sehingga byte yang disisipkan dapat menggeser sisa berkas dan membuat banyak posisi berikutnya berbeda.
