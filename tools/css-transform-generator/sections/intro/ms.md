## Cara menjana transformasi CSS

Gerakkan peluncur atau gunakan kekunci anak panah untuk perubahan kecil. Pilih paksi pada grid sembilan titik, kemudian salin deklarasi ke dalam peraturan CSS. Pratonton dizum keluar apabila perlu supaya kotak asal dan yang ditransformasikan kekal kelihatan. Zum ini berasingan daripada skala dalam CSS.

Contohnya, deklarasi ini menggerakkan kad 24 piksel ke kanan dan memutarkannya 15 darjah di sekitar bucu kiri atas.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Mengapa susunan transformasi penting?

Penjana menulis fungsi dalam susunan tetap dan menggugurkan yang tiada kesan. Untuk mengikuti titik pada elemen, mulakan dari kanan dengan `scale()`, `skewY()`, `skewX()`, `rotate()`, kemudian `translate()`. Meletakkan translasi terakhir dalam pengiraan ini mengekalkan gerakan mendatar dan menegak sejajar dengan paksi halaman. Menukar susunan putaran dan translasi boleh mengubah kedudukan akhir.

## Bagaimanakah titik asal transformasi berfungsi?

Nilai lalai `transform-origin` ialah `50% 50%` untuk kotak HTML. Peratusan pertama diukur dari tepi kiri dan yang kedua dari atas. Pilih bucu untuk memutar elemen seperti panel berengsel. Menukar titik asal tidak memberi kesan yang kelihatan pada translasi sahaja.

Transformasi mengubah cara elemen dilukis. Elemen sekeliling masih menggunakan ruang susun atur asalnya. Untuk melembutkan perubahan antara dua keadaan, cuba [Penjana Bézier Kubik CSS](/ms/tools/css-cubic-bezier-generator/).
