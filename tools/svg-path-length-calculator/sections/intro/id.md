## Cara mengukur jalur SVG

Salin teks dalam atribut `d` dari satu elemen `<path>` dan tempel tanpa tanda kutip. Browser memperkirakan panjang dalam satuan pengguna SVG lokal dengan `getTotalLength()`. Pratinjau disesuaikan tanpa mengubah ukuran. Kotak pembatas memberikan batas geometris sebelum lebar garis, penanda, dan transformasi.

Coba `M0 0 H3 V4 Z`. Dua sisi pertama berukuran 3 dan 4 satuan. Perintah penutup `Z` menambah diagonal 5 satuan sehingga keliling 12. Hapus `Z` dan panjang menjadi 7.

## Menemukan titik sepanjang kurva

Geser penggeser untuk menempatkan penanda pada persentase jarak total. Pada 50% segitiga tertutup, penanda berjarak 6 satuan dari awal pada `(3, 3)`. Pada kurva Bézier, setengah jarak dapat berbeda dari titik dengan parameter 0,5. Browser memakai `getPointAtLength()`. Perintah pindah baru memulai subjalur terpisah. Celah tidak menambah panjang sehingga penanda dapat melompat.

## Menggunakan panjang untuk animasi garis

Untuk satu jalur berkesinambungan, atur `stroke-dasharray` dan `stroke-dashoffset` ke panjang yang disalin lalu animasikan offset ke nol dengan [keyframe CSS](/id/tools/css-animation-generator/). Gunakan nilai tanpa satuan. Jika elemen menetapkan `pathLength`, gunakan skala tersebut untuk nilai garis putus-putus. Setiap subjalur memulai ulang polanya.

Jalur yang sama dapat terlihat lebih besar atau kecil menurut viewBox, ukuran CSS, dan transformasi. Satuan pengguna tidak selalu sama dengan piksel layar. Periksa gambar lengkap di [penampil SVG](/id/tools/svg-viewer/). Perkiraan kurva dan busur dapat sedikit berbeda antar browser.
