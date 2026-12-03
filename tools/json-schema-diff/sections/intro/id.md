## Bandingkan versi JSON Schema sebelum mengubah API

Bandingkan dua versi JSON Schema untuk mengetahui properti yang menjadi wajib, tipe yang berubah, dan nilai enum yang ditambahkan atau dihapus. Tempel setiap skema atau buka berkas JSON lokal. Perbandingan dilakukan di browser Anda.

## Baca perbedaan berdasarkan lokasinya

Masukkan versi yang sudah dipublikasikan di bagian **Sebelum** dan versi yang diusulkan di bagian **Sesudah**, lalu pilih **Bandingkan skema**. **Muat contoh** menampilkan skema respons API yang mewajibkan `name`, mengubah tipe `id` dari `integer` menjadi `string`, dan menambahkan `archived` ke enum `status`.

Hasil menunjukkan JSON Pointer untuk setiap kata kunci yang berubah. Misalnya, `/properties/id/type` menunjuk ke deklarasi `type` untuk `id`. Gunakan grup untuk meninjau properti wajib, tipe data, atau nilai enum. Anda juga dapat memfilter berdasarkan sebagian teks pointer. Jika hanya urutan daftar nama properti wajib, nama tipe, atau nilai enum yang berubah, hasil perbandingan tetap sama.

## Tinjau dampaknya pada API

Alat membandingkan properti yang dideklarasikan, definisi bernama di `$defs` dan `definitions`, serta skema elemen array. Perubahan langsung pada `$ref` juga ditampilkan. Untuk memeriksa perubahan isi berkas lain yang dirujuk, bandingkan versi berkas tersebut secara langsung.

Jika ada properti yang menjadi wajib, periksa payload yang tidak menyertakannya. Jika ada nilai enum yang dihapus, periksa contoh dan klien yang masih mengirimkannya. Laporan mencakup kata kunci yang ditampilkan. Gunakan validator JSON Schema dengan payload yang mewakili penggunaan sebenarnya untuk meninjau dampak keseluruhan skema dan aturan validasinya.
