## Cipta animasi CSS dengan dua bingkai kekunci

Pilih pratetap dan laraskan bingkai mula dan akhir secara berasingan. Untuk membuat kad yang muncul beransur-ansur sambil bergerak ke atas, mulakan dengan anjakan menegak 40 px dan kelegapan 0%. Pada bingkai akhir, tetapkan anjakan kepada 0 px dan kelegapan kepada 100%. Nilai anjakan positif menggerakkan elemen ke kanan atau ke bawah. Skala 100% mengekalkan saiz asal elemen.

Tetapkan tempoh dan fungsi pemasaan, kemudian mainkan pratonton. Jeda animasi untuk meneliti gerakan atau mainkan semula dari awal. Apabila anda mengubah sesuatu nilai, main balik berhenti supaya anda dapat melihat bingkai kekunci yang dipilih. Pilih Set semula pratetap untuk memulihkan nilai asal pratetap tersebut.

## Gunakan animasi pada elemen

Salin CSS ke dalam helaian gaya dan tambahkan kelas `animated` pada elemen, contohnya `<div class="animated">Hello</div>`. Peraturan `@keyframes` menentukan kedua-dua keadaan elemen. Sifat ringkas `animation` menerapkan animasi pada kelas itu. Untuk menggunakan beberapa animasi pada satu halaman, berikan nama yang berbeza kepada setiap kelas dan peraturan bingkai kekunci, kemudian kemas kini rujukan nama dalam sifat ringkas tersebut.

Selagi animasi digunakan, nilai transformasi dan kelegapan animasi menggantikan nilai sedia ada. Jika elemen sudah menggunakan transformasi untuk susun atur, letakkannya dalam elemen pembalut dan animasikan pembalut itu. Contoh ini menggunakan susun atur dari kiri ke kanan. Arah putaran CSS mungkin terbalik dalam susun atur dari kanan ke kiri.

## Pemasaan, pengulangan dan pengurangan gerakan

Gunakan `ease-out` untuk kesan kemunculan elemen atau `linear` untuk putaran pada kelajuan tetap. Selepas satu main balik, elemen kekal dalam keadaan bingkai kekunci terakhir. Dalam mod berulang, elemen terus kembali ke titik mula selepas setiap main balik. Dalam mod ulang-alik, arah gerakan bertukar setiap kali animasi selesai. Oleh itu, satu perjalanan pergi dan balik mengambil masa dua kali ganda tempoh yang dipilih.

Pratonton hanya berjalan apabila anda memulakannya. Kelas yang disalin hanya memainkan animasi secara automatik apabila syarat `prefers-reduced-motion: no-preference` dipenuhi. Pastikan elemen masih boleh digunakan tanpa animasi dan sediakan cara untuk menjeda gerakan yang berterusan pada halaman anda.

Cuba [Penjana Transformasi CSS](/ms/tools/css-transform-generator/) untuk melihat kesan perubahan titik asal transformasi atau gunakan [Penjana Bézier Kubik CSS](/ms/tools/css-cubic-bezier-generator/) untuk mereka bentuk fungsi pemasaan tersuai bagi helaian gaya anda.
