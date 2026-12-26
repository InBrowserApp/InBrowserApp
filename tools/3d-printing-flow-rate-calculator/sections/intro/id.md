## Berapa banyak plastik yang keluar tiap detik?

Gunakan lebar garis dari slicer. Nilainya bisa berbeda dari diameter nozel. Masukkan tinggi lapisan dan kecepatan dalam mm/s saat mencetak garis. Abaikan gerakan tanpa ekstrusi. Laju alir volumetrik dalam mm³/s menunjukkan volume plastik cair yang keluar per detik. Pada pengali ekstrusi 100%, slicer menggunakan volume nominal. Mengubah persentase ini mengubah jumlah plastik yang keluar.

Untuk penampang persegi panjang, kalikan lebar dengan tinggi untuk mendapatkan luasnya. Kalikan luas dengan kecepatan untuk memperoleh laju alir. Dengan lebar 0,45 mm, tinggi 0,2 mm, dan kecepatan 100 mm/s, luasnya 0,09 mm² dan laju alir yang diperlukan 9 mm³/s.

## Menentukan batas kecepatan hotend

Bagi batas aliran hasil pengujian dengan luas penampang. Pada ukuran yang sama, batas 12 mm³/s menghasilkan kecepatan sekitar 133,33 mm/s. Dalam model persegi panjang, jika hanya tinggi lapisan yang digandakan, kecepatannya menjadi setengah. Periksa secara terpisah garis isian yang lebih lebar dan lapisan pertama yang lebih tebal.

Batas di atas hanya contoh. Uji dengan nozel, filamen, dan suhu yang akan digunakan. Sisakan margin agar ekstrusi stabil. Percepatan, pendinginan, dan lintasan pendek dapat mengurangi kecepatan aktual. Periksa lintasan dari slicer dengan [Penampil G-code](../gcode-viewer/) atau isi gulungan dengan [Kalkulator Sisa Filamen](../remaining-filament-calculator/).

## Kapan memilih ujung membulat?

Sebagian slicer memodelkan penampang garis yang ditekan ke lapisan sebelumnya sebagai persegi panjang dengan setengah lingkaran pada tiap ujung. Untuk lebar w dan tinggi h, luasnya `(w − h) × h + π × h² / 4`. Contoh tadi menghasilkan sekitar 8,14 mm³/s. Pilih model yang sesuai dengan slicer Anda. Bentuk penampang berbeda saat mencetak jembatan tanpa penyangga.
