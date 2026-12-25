## Mengubah huruf kolom Excel menjadi nomor dan sebaliknya

Masukkan label kolom seperti `AA`, nomor seperti `27`, atau referensi sel seperti `$AA$12`. Ketiganya menunjukkan kolom yang sama. Tempel beberapa entri untuk mengubahnya secara berurutan. Salin hasil yang diperlukan untuk menempel satu nilai per baris ke lembar bentang.

Misalnya, `Z AA 52 $BC$7` menghasilkan huruf **Z, AA, AZ, BC** dan nomor kolom **26, 27, 52, 55**. Konverter mempertahankan duplikat dan mengabaikan baris saat menghitung kolom. Gunakan referensi tunggal tanpa nama lembar atau rentang.

## Mengapa AA muncul setelah Z?

Excel menetapkan nilai 1 hingga 26 untuk A hingga Z. Setiap posisi di sebelah kiri bernilai 26 kali lebih besar. Misalnya, `BC = 2 × 26 + 3 = 55`. Untuk mengubah nomor kembali menjadi huruf, kurangi satu sebelum menghitung sisa bagi dengan 26. Dengan begitu, sisa nol mewakili A.

Lembar kerja Excel modern memiliki kolom **A hingga XFD** (1 hingga 16384) dan hingga 1048576 baris. Di Excel, `=COLUMN(BC7)` menghasilkan 55.

## Nomor kolom dan indeks berbasis nol

Excel menghitung kolom pertama sebagai 1. Banyak bahasa pemrograman menghitung elemen pertama array sebagai 0, sehingga BC sesuai dengan indeks 54 dalam baris yang dimulai dari A. Untuk pilihan yang dimulai lebih jauh, kurangi dengan nomor kolom pertama pada pilihan tersebut.

Gunakan [penampil Excel](/tools/xlsx-viewer/) untuk memeriksa buku kerja atau [editor CSV](/tools/csv-editor/) untuk memeriksa urutan bidang dalam berkas data.
