## Cara membalik teks

Tempel teks dan pilih bagian yang akan dibalik. Hasil diperbarui saat Anda mengetik. Gunakan **Salin hasil** untuk menempelkannya ke dokumen atau lembar kerja. Teks tetap berada di browser Anda.

- **Seluruh teks** membalik urutan dari karakter terakhir ke pertama, termasuk pemisah baris. Misalnya, `Hello!` menjadi `!olleH`.
- **Karakter pada setiap baris** membalik setiap baris tanpa memindahkannya. Gunakan untuk kolom berisi string pendek.
- **Urutan kata pada setiap baris** mengubah `one two three` menjadi `three two one`. Kata adalah kelompok karakter yang bukan spasi. Tanda baca berpindah bersama kata, sedangkan celah, termasuk tab dan spasi berulang, tetap pada urutannya.
- **Urutan baris** menempatkan baris terakhir di awal. Misalnya, balik log untuk membaca entri terlama lebih dulu. Baris kosong dan duplikat dipertahankan. Baris baru di akhir tetap berada di akhir dalam mode ini.

## Apa yang terjadi pada emoji dan teks kanan-ke-kiri?

Pembalikan karakter menggunakan batas grafem Unicode pada browser. Huruf dan aksen gabungannya atau emoji dan warna kulitnya biasanya berpindah sebagai satu unit. Kolom teks menormalkan akhir baris menjadi LF.

Pembalikan mengubah urutan karakter yang tersimpan. Browser tetap menerapkan arah baca normal pada campuran teks Arab, Ibrani, Latin, dan angka.

Untuk mengurutkan daftar menurut abjad, gunakan [Pengurut Baris Teks](/id/tools/text-line-sorter/). Untuk mengacak urutan item, coba [Pengacak Daftar](/id/tools/list-randomizer/).
