## Cara mencari FSTB dan GSTK bagi beberapa nombor

Masukkan sekurang-kurangnya dua integer. Anda juga boleh menampal satu lajur daripada hamparan. Ruang, koma dan baris baharu memisahkan nombor. Jadi, taip `1200` untuk seribu dua ratus. Kedua-dua jawapan dikemas kini semasa anda menaip. Buka **Langkah pengiraan** untuk melihat perubahan jawapan setiap kali anda memasukkan nombor baharu.

Pilih **Cuba contoh** atau masukkan `12, 18, 24`. Faktor sepunya terbesar (FSTB) bagi ketiga-tiga nombor ini ialah **6** dan gandaan sepunya terkecil (GSTK) ialah **72**. Dalam bahasa Inggeris, FSTB juga dikenali dengan singkatan GCD, GCF atau HCF.

## Bilakah anda perlu menggunakan FSTB atau GSTK?

**Membahagikan barang sama rata.** Anda mempunyai 12 batang pensel, 18 keping pelekat dan 24 keping kad. Jika setiap beg mesti mengandungi jenis dan bilangan barang yang sama, anda boleh mengisi paling banyak 6 beg tanpa baki. Setiap beg mengandungi 2 batang pensel, 3 keping pelekat dan 4 keping kad. FSTB ialah nombor terbesar yang boleh membahagi ketiga-tiga kuantiti itu tanpa baki.

**Menentukan waktu berlepas serentak.** Tiga bas bertolak serentak. Bas pertama bertolak setiap 12 minit, bas kedua setiap 18 minit dan bas ketiga setiap 24 minit. Ketiga-tiga bas akan bertolak serentak semula buat kali pertama selepas 72 minit. Bagi integer positif, GSTK ialah gandaan positif terkecil yang dikongsi oleh semua integer itu. GSTK bagi penyebut pecahan `1/12`, `1/18` dan `1/24` juga memberikan penyebut sepunya terkecil. Gunakan [Kalkulator Pecahan](/ms/tools/fraction-calculator/) untuk menambah dua pecahan pada satu masa atau mempermudah jawapannya.

## Cara pengiraan

Algoritma Euclid menggunakan baki pembahagian untuk mencari FSTB. Bagi 18 dan 12, langkah pertama memberikan `18 = 1 × 12 + 6`, diikuti dengan `12 = 2 × 6 + 0`. Baki terakhir yang bukan sifar ialah 6. Untuk mencari GSTK, bahagikan satu daripada nombor itu dengan 6 dan darabkan hasil bahagi dengan nombor yang satu lagi. Hasilnya ialah `12 ÷ 6 × 18 = 36`.

Apabila anda memasukkan nombor seterusnya, teruskan kedua-dua pengiraan secara berasingan. FSTB bagi 6 dan 24 kekal 6. Untuk mencari GSTK bagi **36** dan **24**, gunakan FSTB bagi kedua-dua nombor ini, iaitu 12. Maka, `36 ÷ 12 × 24 = 72`.

## Bagaimana pula dengan nombor negatif dan sifar?

Kalkulator menggunakan nilai mutlak. Jadi, bagi `-12, 18`, FSTB ialah 6 dan GSTK ialah 36. Jika mana-mana nombor ialah sifar, GSTK juga sifar. FSTB bagi 0 dan 18 ialah 18. Jika semua nombor ialah sifar, kalkulator ini menetapkan kedua-dua jawapan kepada 0. Pengiraan menggunakan integer memastikan jawapan kekal tepat walaupun nilainya besar. Semua digit disalin apabila anda menyalin jawapan.
