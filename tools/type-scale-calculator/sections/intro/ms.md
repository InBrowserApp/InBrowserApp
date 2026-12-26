## Membina skala tipografi untuk laman web

Mulakan dengan saiz teks utama. Cuba nisbah 1.125 untuk sedikit perbezaan antara label dan perenggan atau 1.25 untuk membezakan aras tajuk dengan lebih jelas. Pilih bilangan aras di atas dan di bawah saiz asas. Masukkan tajuk sebenar untuk membandingkan saiz menggunakan fon yang tersedia dalam pelayar.

## Cara nisbah skala berfungsi

Darabkan saiz dengan nisbah setiap kali naik satu aras. Bahagikan dengan nisbah yang sama untuk turun satu aras. Formulanya ialah `size = base × ratio^step`. Dengan saiz asas 16 px dan nisbah 1.25, dua aras seterusnya ialah 20 px dan 25 px. Satu aras di bawah saiz asas ialah 12.8 px. Pastikan teks kecil mudah dibaca pada tahap zum yang dikehendaki.

## Menggunakan pemboleh ubah CSS

Saiz fon elemen akar html boleh berbeza daripada saiz asas teks utama. Jika saiz akar ialah 16 px, maka 20 px bersamaan dengan `1.25rem`. Apabila saiz akar ditukar kepada 20 px, nilai 20 px tadi menjadi `1rem`. Gunakan [Penukar px, rem dan em](../px-rem-em-converter/) untuk membandingkan nilai satu demi satu.

Tampalkan blok `:root` ke dalam helaian gaya. Gunakan `font-size: var(--step-0);` untuk teks utama dan `font-size: var(--step-2);` untuk tajuk jika aras itu tersedia. Aras negatif menggunakan nama seperti `--step--1`. Pemboleh ubah ini tidak mengubah saiz fon akar. Untuk membesarkan tajuk apabila ruang paparan semakin lebar, gunakan [Kalkulator CSS clamp()](../css-clamp-calculator/) bagi mengira nilai antara dua saiz.
