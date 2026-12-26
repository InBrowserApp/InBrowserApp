## Berapa banyak plastik yang keluar setiap saat?

Gunakan lebar garisan dalam perisian penghiris. Nilai ini mungkin berbeza daripada diameter muncung. Masukkan tinggi lapisan dan kelajuan semasa mencetak garisan dalam mm/s. Abaikan pergerakan tanpa penyemperitan. Kadar aliran isi padu dalam mm³/s menunjukkan isi padu plastik cair yang keluar setiap saat. Pada pengganda penyemperitan 100%, perisian menggunakan isi padu nominal. Perubahan peratusan ini mengubah jumlah plastik yang keluar.

Untuk keratan rentas segi empat tepat, darabkan lebar dengan tinggi bagi mendapatkan luasnya. Darabkan luas dengan kelajuan untuk mendapatkan kadar aliran. Pada lebar 0.45 mm, tinggi 0.2 mm dan kelajuan 100 mm/s, luasnya ialah 0.09 mm² dan kadar aliran yang diperlukan ialah 9 mm³/s.

## Menentukan had kelajuan hotend

Bahagikan had aliran yang diuji dengan luas keratan rentas. Dengan ukuran yang sama, had 12 mm³/s memberikan kelajuan kira-kira 133.33 mm/s. Dalam model segi empat tepat, jika hanya tinggi lapisan digandakan, kelajuan menjadi separuh. Semak garisan isian yang lebih lebar dan lapisan pertama yang lebih tebal secara berasingan.

Had ini sekadar contoh. Uji dengan muncung, filamen dan suhu sebenar. Tinggalkan sedikit ruang di bawah had untuk penyemperitan yang sekata. Pecutan, penyejukan dan laluan pendek boleh mengurangkan kelajuan sebenar. Semak laluan cetakan dalam [Pemapar G-code](../gcode-viewer/) atau baki pada gelendong dengan [Kalkulator Baki Filamen](../remaining-filament-calculator/).

## Bila perlu memilih hujung bulat?

Sesetengah perisian penghiris memodelkan keratan rentas garisan yang ditekan pada lapisan sebelumnya sebagai segi empat tepat dengan separuh bulatan di setiap hujung. Bagi lebar w dan tinggi h, luasnya ialah `(w − h) × h + π × h² / 4`. Contoh tadi memberikan kira-kira 8.14 mm³/s. Pilih model yang sepadan dengan perisian anda. Jalur plastik yang merentangi ruang tanpa sokongan mempunyai bentuk yang berbeza.
