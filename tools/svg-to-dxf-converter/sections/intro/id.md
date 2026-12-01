## Konversi kontur SVG ke DXF

Buka atau seret dan letakkan file vektor `.svg`, atau coba contoh pelat pemasangan. Periksa pratinjau dan ukuran kontur, pilih milimeter atau inci, lalu tekan **Unduh DXF**. File DXF ASCII berisi polyline yang dapat diedit di aplikasi CAD untuk menyiapkan desain bagi mesin pemotong laser atau router CNC.

## Bagaimana skala SVG dipertahankan?

Konverter menggunakan ukuran halaman SVG dan atribut `viewBox` untuk menempatkan geometri. Ukuran dalam piksel dihitung berdasarkan 96 piksel per inci. Misalnya, kontur selebar 96 piksel akan diekspor dengan lebar 25,4 mm atau 1 in. Mengganti satuan akan mengubah nilai koordinat dan pengaturan satuan DXF dengan tetap mempertahankan ukuran fisik. Periksa dimensinya di aplikasi CAD atau perangkat lunak pemotong sebelum mulai memproses bahan.

## Bagian mana yang dikonversi?

Jalur, persegi panjang, lingkaran, elips, garis, dan poligon menjadi polyline. Konverter menerapkan atribut `transform` SVG pada grup dan menjaga kontur tertutup tetap tertutup. Kurva dibentuk dari segmen garis lurus pendek agar file dapat dibuka di aplikasi yang mendukung polyline. Pratinjau menampilkan geometri tanpa warna, isian, atau ketebalan garis SVG.

Ubah teks dan simbol tertaut menjadi jalur di editor vektor sebelum membuka SVG. Konverter melewati gambar raster, konten yang memakai klip atau masker, SVG yang bersarang, dan bentuk yang posisinya diatur melalui CSS. Agar geometri berbasis CSS ikut dikonversi, ekspor sebagai jalur dari editor Anda. Gunakan [Penampil DXF](../dxf-viewer/) untuk memeriksa hasil ekspor, atau coba [Konverter DXF ke SVG](../dxf-to-svg-converter/) untuk konversi sebaliknya.
