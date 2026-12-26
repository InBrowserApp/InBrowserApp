## Membuat skala tipografi untuk situs web

Mulai dari ukuran teks isi. Coba rasio 1,125 agar ukuran label dan paragraf sedikit berbeda atau 1,25 untuk memperjelas perbedaan antarjudul. Tentukan jumlah tingkat di atas dan di bawah ukuran dasar. Ketik judul yang akan dipakai untuk membandingkan setiap ukuran dengan font yang tersedia di peramban.

## Cara kerja rasio skala

Setiap naik satu tingkat, kalikan ukuran dengan rasio. Saat turun satu tingkat, bagi dengan rasio tersebut. Rumusnya `size = base × ratio^step`. Dengan ukuran dasar 16 px dan rasio 1,25, dua tingkat berikutnya adalah 20 px dan 25 px. Satu tingkat di bawahnya adalah 12,8 px. Pastikan teks kecil mudah dibaca pada tingkat pembesaran yang dituju.

## Menggunakan variabel CSS

Ukuran font elemen akar html bisa berbeda dari ukuran dasar teks isi. Jika ukuran akar 16 px, maka 20 px setara dengan `1.25rem`. Ubah ukuran akar menjadi 20 px dan nilai 20 px tadi menjadi `1rem`. Gunakan [Konverter px, rem, dan em](../px-rem-em-converter/) untuk membandingkan nilai satu per satu.

Tempel blok `:root` ke lembar gaya. Gunakan `font-size: var(--step-0);` untuk teks isi dan `font-size: var(--step-2);` untuk judul jika tingkat tersebut tersedia. Nama variabel untuk tingkat negatif berbentuk seperti `--step--1`. Variabel ini tidak mengubah ukuran font akar. Agar judul membesar saat area tampilan melebar, gunakan [Kalkulator CSS clamp()](../css-clamp-calculator/) untuk melakukan interpolasi antara dua ukuran.
