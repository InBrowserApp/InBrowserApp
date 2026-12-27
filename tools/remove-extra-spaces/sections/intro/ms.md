## Buang ruang berlebihan tanpa menghilangkan pemisah baris

Tampal teks daripada halaman web, PDF atau hamparan. Secara lalai, alat ini membuang ruang di awal dan akhir setiap baris serta menggabungkan ruang biasa yang berturutan menjadi satu. Contohnya, `Teh   hijau` menjadi `Teh hijau`. Susunan baris, baris kosong dan pemisah baris terakhir dikekalkan. Salin hasilnya atau muat turun fail teks UTF-8. Semua pemprosesan berlaku dalam pelayar.

## Bersihkan sel tanpa mengubah kedudukan lajur

Apabila anda menyalin julat daripada Excel atau Google Sheets, papan klip biasanya menggunakan tab antara sel dan pemisah baris antara baris. Biarkan penukaran tab dimatikan untuk membersihkan setiap sel secara berasingan. Dua tab berturutan masih menandakan lajur kosong. Anda boleh menampal hasilnya semula ke dalam julat yang sama. Data diproses sebagai teks biasa, jadi semak pratonton jika sel itu sendiri mengandungi tab atau pemisah baris.

Untuk menukar jadual kepada baris teks biasa, tukar tab kepada ruang dan biarkan pilihan penggabungan ruang dihidupkan. Untuk membuang ruang di awal dan akhir sahaja, matikan penggabungan ruang dan penggantian ruang tanpa putus. Semak inden kod dan penjajaran data berlebar tetap dalam pratonton.

## Mengapa masih ada ruang selepas menggunakan TRIM?

Fungsi TRIM dalam Excel mengendalikan ruang biasa (`U+0020`). Halaman web sering menggunakan ruang tanpa putus (`U+00A0`) supaya nombor dan unitnya kekal pada baris yang sama. Alat ini boleh menggantikan aksara tersebut dan ruang sempit tanpa putus (`U+202F`) sebelum membersihkan hujung teks. Matikan pilihan ini untuk mengekalkan aturan pemisahan baris.

Aksara lain termasuk ruang lebar penuh dan tanda lebar sifar dikekalkan. Gunakan [Pemeriksa aksara tidak kelihatan Unicode](../unicode-invisible-character-checker/) untuk mengesan tanda tersembunyi atau [Buang Pemisah Baris](../remove-line-breaks/) untuk menyambungkan ayat yang terpisah.
