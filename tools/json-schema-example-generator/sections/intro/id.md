## Buat contoh JSON dari skema

Tempel JSON Schema atau buka file JSON UTF-8, lalu pilih **Buat contoh JSON**. Alat ini membuat contoh dan memeriksanya terhadap skema sebelum menampilkannya. Salin atau unduh JSON untuk dokumentasi API, data pengujian, atau pengembangan. Kedua langkah berjalan di browser Anda.

## Cara generator memilih nilai

Generator mempertimbangkan properti dan batasan seperti bidang wajib, daftar nilai yang diizinkan, elemen array, dan format string yang umum. Jika ada, alat ini mencoba nilai dari `examples` atau `default` dan dapat membuat alternatif jika nilai tersebut gagal divalidasi. Misalnya, jika `role` hanya mengizinkan `"admin"` dan `"member"`, hasilnya menggunakan salah satu nilai tersebut. Buat contoh lagi untuk mencoba kombinasi lain.

## Versi skema dan referensi

Gunakan JSON Schema Draft 7 atau 2020-12. Jika skema tidak memiliki `$schema`, alat ini menggunakan versi 2020-12. Gunakan JSON Pointer lokal untuk merujuk ke definisi dalam file yang sama, misalnya `"$ref": "#/$defs/user"`. Jika alat ini tidak menemukan contoh yang sesuai, coba skema yang lebih sederhana. Skema tetap bisa valid meskipun alat ini tidak menemukan nilai yang sesuai.
