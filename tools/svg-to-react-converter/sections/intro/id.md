## Ubah kode SVG menjadi komponen React

Tempel kode SVG dari alat desain atau buka file `.svg`. Coba contoh untuk melihat cara gradien dan jalur dengan garis tepi ditulis dalam React. Konverter mempertahankan `viewBox`, bentuk, dan definisi SVG seperti gradien, mask, serta jalur kliping. Nama atribut mengikuti konvensi React, misalnya `className`, `strokeWidth`, dan `fillRule`. Deklarasi CSS sebaris diubah menjadi objek `style`.

## Pilih JSX atau TSX dan gunakan komponennya

Beri nama komponen, misalnya `ArrowIcon`. Pilih JSX untuk JavaScript atau TSX untuk TypeScript dengan tipe props SVG. Salin kode atau unduh file `.jsx` atau `.tsx`. Komponen ini adalah ekspor default. Impor komponen ke proyek React, lalu berikan props seperti `className`, `width`, `height`, atau `aria-label` ke elemen SVG akarnya. Kode menggunakan transformasi JSX modern.

## Periksa gaya tertanam dan referensi

Konversi berlangsung di browser. Pratinjau menampilkan SVG sebagai gambar sehingga font dan gambar eksternal mungkin tidak terlihat. Skrip, penangan peristiwa sebaris, metadata editor, dan HTML yang tertanam di `foreignObject` dihilangkan dari komponen. ID lokal dan selektor CSS dipertahankan. Gunakan nama unik untuk ID dan selektor jika beberapa SVG memakai nama yang sama di satu halaman, atau jika komponen dengan ID dirender beberapa kali.
