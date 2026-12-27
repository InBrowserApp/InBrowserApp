## Cipta spinner pemuatan untuk halaman web

Pilih cincin berputar, titik berdenyut atau bar bergerak. Tetapkan lebar dalam piksel dan masa satu kitaran dalam milisaat. Tempoh yang lebih pendek menjadikan animasi lebih pantas. Cuba **24 px dan 900 ms** untuk penunjuk kecil di sebelah “Menyimpan perubahan…”.

Gunakan latar gelap untuk melihat warna pada permukaan lain. Latar pratonton dan kawalan jeda hanya terdapat dalam penjana. Hanya warna spinner dimasukkan ke dalam CSS. Teks mewarisi warna halaman, jadi [semak kontrasnya](/ms/tools/color-contrast-checker/) dengan latar sebenar.

## Letakkan HTML dan CSS

Tampal CSS ke dalam helaian gaya dan sisipkan HTML di tempat status perlu muncul. Animasi menggunakan kerangka utama CSS tanpa pustaka JavaScript atau fail imej. Aplikasi mengawal masa status dipaparkan, dibuang atau digantikan dengan hasil.

Cincin berputar sekali setiap kitaran. Titik dan bar menggunakan tiga elemen dengan lengah yang berperingkat. Untuk menggunakan reka bentuk berbeza pada satu halaman, berikan nama berbeza kepada setiap set kelas dan kerangka utama, kemudian kemas kini rujukannya. Gunakan [penjana animasi CSS](/ms/tools/css-animation-generator/) untuk peralihan tersuai antara dua keadaan.

## Pastikan mesej pemuatan berguna tanpa gerakan

HTML yang dijana menggunakan `role="status"` untuk kawasan status yang diumumkan selepas pembaca skrin selesai membaca teks semasa dan `aria-hidden="true"` pada bentuk hiasan. Untuk pengumuman yang boleh dipercayai, letakkan rantau status kosong pada halaman terlebih dahulu dan kemas kini kandungannya apabila kerja bermula. Elakkan mengulang mesej pada setiap kitaran animasi.

Animasi hanya berjalan apabila `prefers-reduced-motion: no-preference` sepadan. Apabila gerakan dikurangkan, bentuk kekal pegun dan mesej masih kelihatan. Gunakan spinner apabila baki kerja tidak diketahui. Jika peratus siap diketahui, elemen `<progress>` berlabel boleh memberikan maklum balas yang lebih berguna.
