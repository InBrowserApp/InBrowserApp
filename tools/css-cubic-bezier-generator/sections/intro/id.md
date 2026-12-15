## Cara membuat kurva easing CSS

Pilih prasetel atau seret kedua titik kontrol. Anda juga dapat memasukkan koordinatnya langsung. Pilih **Putar** untuk membandingkan kurva Anda dengan gerak linear selama durasi yang sama. Salin nilainya ke transisi CSS atau gunakan sebagai nilai `animation-timing-function`.

Misalnya, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` membuat perubahan `transform` dimulai perlahan, dipercepat, lalu melambat. Kurva ini setara dengan `ease-in-out`. Ubah `300ms` untuk menyesuaikan durasi tanpa mengubah kurva.

## Cara membaca grafik

Sumbu horizontal menunjukkan waktu yang berlalu sebagai bagian dari durasi. Sumbu vertikal menunjukkan progres dari nilai awal ke nilai akhir. Bagian yang lebih curam berarti perubahan lebih cepat. Grafik menggambarkan waktu, bukan jalur objek di layar.

Titik akhir tetap di `(0, 0)` dan `(1, 1)`. Empat angka dalam `cubic-bezier(x1, y1, x2, y2)` menggambarkan dua titik kontrol di antaranya. CSS mengharuskan kedua koordinat X antara 0 dan 1. Y boleh di luar rentang itu. Coba `cubic-bezier(0.34, 1.56, 0.64, 1)` untuk melihat objek melewati tujuan lalu kembali. Properti dengan rentang terbatas, seperti opasitas, dapat menyembunyikan efek ini.

## Prasetel mana yang sebaiknya digunakan?

Coba `ease-out` untuk elemen yang masuk dengan cepat lalu melambat hingga berhenti. Gunakan `ease-in` untuk gerakan keluar yang makin cepat. Pilih `linear` untuk laju konstan. Saat menganimasikan antarmuka, hormati pengaturan `prefers-reduced-motion` pengguna. Untuk efek hover kartu, gunakan [Generator Bayangan Kotak CSS](/id/tools/css-box-shadow-generator/) untuk merancang kedua keadaan bayangan.
