## Cara membuat transformasi CSS

Geser penggeser atau gunakan tombol panah untuk perubahan kecil. Pilih poros pada kisi sembilan titik, lalu salin deklarasi ke aturan CSS. Pratinjau diperkecil bila perlu agar kotak asli dan hasil transformasi tetap terlihat. Zoom ini terpisah dari skala dalam CSS.

Misalnya, deklarasi ini menggeser kartu 24 piksel ke kanan dan memutarnya 15 derajat di sekitar sudut kiri atas.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Mengapa urutan transformasi penting?

Generator menulis fungsi dalam urutan tetap dan menghilangkan yang tidak berpengaruh. Untuk mengikuti titik pada elemen, mulai dari kanan dengan `scale()`, `skewY()`, `skewX()`, `rotate()`, lalu `translate()`. Menempatkan translasi terakhir dalam perhitungan ini menjaga gerakan horizontal dan vertikal sejajar dengan sumbu halaman. Menukar rotasi dan translasi dapat mengubah posisi akhir.

## Bagaimana titik asal transformasi bekerja?

Nilai default `transform-origin` adalah `50% 50%` untuk kotak HTML. Persentase pertama diukur dari tepi kiri dan kedua dari atas. Pilih sudut untuk memutar elemen seperti panel berengsel. Mengubah titik asal tidak berpengaruh secara visual pada translasi saja.

Transformasi mengubah cara elemen digambar. Elemen di sekitarnya tetap menggunakan ruang tata letak aslinya. Untuk memperhalus perubahan antara dua keadaan, coba [Generator Kurva Bézier Kubik CSS](/id/tools/css-cubic-bezier-generator/).
