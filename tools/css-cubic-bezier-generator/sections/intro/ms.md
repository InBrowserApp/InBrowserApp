## Cara mencipta lengkung easing CSS

Pilih pratetap atau seret kedua-dua titik kawalan. Anda juga boleh memasukkan koordinatnya secara langsung. Pilih **Main** untuk membandingkan lengkung anda dengan gerakan linear dalam tempoh yang sama. Salin nilai ke dalam peralihan CSS atau gunakannya sebagai nilai `animation-timing-function`.

Contohnya, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` menjadikan perubahan `transform` bermula perlahan, bertambah laju kemudian perlahan semula. Lengkung ini bersamaan dengan `ease-in-out`. Ubah `300ms` untuk melaraskan tempoh tanpa mengubah lengkung.

## Cara membaca graf

Paksi mendatar menunjukkan masa yang berlalu sebagai pecahan tempoh. Paksi menegak menunjukkan kemajuan daripada nilai awal ke nilai akhir. Bahagian yang lebih curam bermaksud perubahan lebih cepat. Graf menerangkan pemasaan, bukan laluan objek pada skrin.

Titik hujung kekal pada `(0, 0)` dan `(1, 1)`. Empat nombor dalam `cubic-bezier(x1, y1, x2, y2)` menerangkan dua titik kawalan perantaraan. CSS memerlukan kedua-dua koordinat X antara 0 dan 1. Y boleh berada di luar julat itu. Cuba `cubic-bezier(0.34, 1.56, 0.64, 1)` untuk melihat objek melepasi destinasi dan kembali. Sifat yang julatnya terhad, seperti kelegapan, mungkin menyembunyikan kesan ini.

## Pratetap manakah yang patut digunakan?

Cuba `ease-out` untuk elemen yang masuk dengan cepat dan perlahan sehingga berhenti. Gunakan `ease-in` untuk gerakan keluar yang semakin pantas. Pilih `linear` untuk kadar tetap. Apabila menganimasikan antara muka, hormati tetapan `prefers-reduced-motion` pengguna. Untuk kesan tuding kad, gunakan [Penjana Bayang Kotak CSS](/ms/tools/css-box-shadow-generator/) untuk mereka kedua-dua keadaan bayang.
