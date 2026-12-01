## Jana contoh JSON daripada skema

Tampal JSON Schema atau buka fail JSON UTF-8, kemudian pilih **Jana contoh JSON**. Alat ini membina contoh dan menyemaknya berdasarkan skema anda sebelum memaparkannya. Salin atau muat turun JSON untuk dokumentasi API, data ujian atau pembangunan. Penjanaan dan semakan dijalankan dalam pelayar anda.

## Cara penjana memilih nilai

Penjana mengambil kira sifat dan kekangan seperti medan wajib, senarai nilai yang dibenarkan, unsur tatasusunan dan format rentetan yang lazim. Jika ada, penjana mencuba nilai daripada `examples` atau `default` dan boleh menjana pilihan lain sekiranya nilai itu gagal disahkan. Contohnya, jika `role` hanya membenarkan `"admin"` dan `"member"`, hasilnya menggunakan salah satu daripada dua nilai itu. Jalankan penjana sekali lagi untuk mencuba gabungan lain.

## Versi skema dan rujukan

Gunakan JSON Schema Draft 7 atau 2020-12. Jika skema tiada `$schema`, alat ini menggunakan versi 2020-12. Gunakan JSON Pointer setempat untuk merujuk takrif dalam fail yang sama, misalnya `"$ref": "#/$defs/user"`. Jika alat ini tidak menemui contoh yang sepadan, cuba skema yang lebih ringkas. Skema masih boleh sah walaupun alat ini tidak menemui nilai yang sepadan.
