## Bulatkan sudut kartu atau tombol

Mulai dengan prasetel, lalu geser penggeser atau fokuskan dan gunakan tombol panah. Lepaskan tautan sudut untuk mengedit satu per satu. Pratinjau menggunakan nilai `border-radius` yang sama dengan yang disalin. Tempel deklarasi dalam aturan CSS elemen Anda. Garis tepi yang terlihat bersifat opsional.

Gunakan `24px` untuk radius tetap. Untuk tombol pil, gunakan radius piksel setidaknya setengah tinggi tombol. Pada tombol yang lebih lebar daripada tingginya, browser mengurangi radius yang terlalu besar sampai ujungnya menjadi setengah lingkaran. Sebaliknya, `50%` menghasilkan elips pada persegi panjang dan lingkaran pada persegi.

## Cara membaca singkatan border-radius

Empat nilai berjalan searah jarum jam dari kiri atas, apa pun arah teksnya. Generator menyingkat nilai berulang bila memungkinkan.

- `border-radius: 24px;` membulatkan keempat sudut sama besar.
- `border-radius: 40px 0;` membulatkan kiri atas dan kanan bawah, sementara dua sudut lainnya tetap siku.
- `border-radius: 8px 16px 24px;` menggunakan 16 piksel untuk kanan atas dan kiri bawah.

## Kapan menggunakan garis miring

Pisahkan radius horizontal dan vertikal untuk membuat sudut elips. Pada `border-radius: 30% / 15%;` setiap lengkung mencakup 30% lebar dan 15% tinggi kotak. Kedua sisi garis miring mengikuti urutan sudut yang sama. Mengganti satuan mempertahankan angka tetapi mengubah artinya.

Jika dua lengkung akan tumpang tindih di sisi mana pun, browser mengurangi semua radius dengan faktor yang sama. Periksa bentuk pada dimensi sebenarnya, terutama saat memakai persen. Untuk menata kartu yang sama, coba [Generator Bayangan Kotak CSS](/id/tools/css-box-shadow-generator/) atau [Generator Gradien CSS](/id/tools/css-gradient-generator/).
