## Tukar antara px, rem dan em

Sunting mana-mana satu daripada tiga medan untuk menukar dua nilai yang lain. Tetapkan saiz fon rujukan supaya sepadan dengan helaian gaya yang sedang anda gunakan. Nilai terakhir yang disunting kekal apabila anda menukar saiz rujukan. Gunakan butang salin di sebelah hasil untuk mendapatkan panjang CSS seperti `1.5rem`.

## Gunakan saiz fon akar untuk rem

Dalam kebanyakan pengisytiharan CSS, `rem` adalah relatif kepada saiz fon unsur akar, biasanya `html`. Dengan saiz fon akar `16px`, `1rem` bersamaan `16px` dan `24px` bersamaan `1.5rem`. Tetapkan medan akar kepada saiz fon terkira yang digunakan oleh halaman anda.

## Pilih saiz fon yang betul untuk em

Apabila anda menetapkan `font-size` dalam `em`, gunakan saiz fon yang diwarisi sebagai rujukan. Untuk sifat seperti `padding` atau `margin`, gunakan saiz fon terkira unsur itu sendiri. Dengan rujukan `20px`, `1.2em` bersamaan `24px`. Saiz rujukan em dan rem boleh berbeza dalam susun atur yang sama.

## Semak formula penukaran

Untuk menukar daripada piksel, bahagikan dengan saiz rujukan yang sepadan. Untuk menukar kembali kepada piksel, darabkan dengan saiz tersebut. Contohnya, panjang `24px` menjadi `1.5rem` dengan akar `16px` dan `1.2em` dengan rujukan `20px`. Di sini `px` bermaksud piksel CSS. Panjang perpuluhan dan bertanda disokong apabila sifat CSS anda membenarkannya.
