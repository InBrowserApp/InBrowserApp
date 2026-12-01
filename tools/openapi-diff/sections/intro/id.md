## Bandingkan dua spesifikasi OpenAPI

Tempel atau buka versi lama di **Spesifikasi acuan** dan versi yang lebih baru di **Spesifikasi baru**. Kemudian pilih **Bandingkan spesifikasi**. Anda bisa membandingkan dokumen OpenAPI berformat YAML dengan dokumen berformat JSON. Pilih **Tukar versi** jika urutannya terbalik. Kedua dokumen diproses di browser Anda.

## Tinjau perubahan sesuai konteksnya

Pilih **Gunakan contoh** dan jalankan perbandingan. Versi baru pada contoh menambahkan `POST /books` dan mengubah skema `Book` yang dapat digunakan kembali. Filter hasil dengan **Ditambahkan**, **Dihapus**, atau **Diubah**, atau cari nama endpoint maupun komponen. Buka salah satu hasil untuk membandingkan nilainya secara berdampingan.

## Baca perbedaan struktur

Perbandingan mengabaikan spasi kosong dan urutan kunci dalam objek. Urutan item dalam daftar tetap diperhitungkan. Perubahan pada deskripsi atau contoh ditampilkan bersama perubahan kontrak API. Perubahan pada skema yang dipakai bersama tercantum di **Komponen**. Tinjau operasi yang menggunakan skema tersebut untuk menilai dampaknya terhadap klien API.
