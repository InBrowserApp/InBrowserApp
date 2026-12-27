## Bagaimanakah cara membuat plot violin daripada hamparan?

Letakkan setiap kumpulan dalam lajur berasingan. Contohnya, bandingkan masa penghantaran bagi tiga laluan dalam unit minit. Pemerhatian pada baris yang sama tidak perlu berpasangan. Bagi sampel yang lebih kecil, biarkan sel kosong dan kekalkan pemisahnya. Sel kosong diabaikan, manakala sifar dikira sebagai satu pemerhatian.

Tampal lajur data dan aktifkan pilihan nama kumpulan jika anda menyertakan baris tajuk. Gunakan tanda perpuluhan mengikut bahasa halaman ini. Bagi CSV yang dipisahkan dengan koma, pilih Koma secara manual. Jika nombor menggunakan koma perpuluhan, asingkan lajur dengan tab atau koma bertitik.

## Bagaimanakah cara mentafsir bentuk plot?

Kedua-dua sisi plot ialah imej cermin bagi lengkung anggaran ketumpatan yang dilicinkan. Bahagian yang lebih lebar menunjukkan nilai yang lebih tertumpu di sekitarnya. Semua kumpulan berkongsi skala mencancang yang sama. Setiap lengkung dilaraskan secara berasingan supaya lebarnya pada ketumpatan tertinggi sama bagi semua kumpulan. Bandingkan saiz sampel menggunakan nombor di bawah setiap kumpulan.

Titik putih menunjukkan median. Bar gelap merentang dari kuartil pertama hingga kuartil ketiga. Seperti dalam [penjana plot kotak](../box-plot-maker/), kuartil dikira melalui interpolasi linear antara pemerhatian yang telah disusun. Bagi nilai 1, 2, 3 dan 4, median ialah 2.5 manakala kuartil pertama dan ketiga masing-masing ialah 1.75 dan 3.25.

## Berapakah tahap pelicinan yang sesuai?

Plot menggunakan kernel Gaussian bagi setiap pemerhatian. Secara lalai, lebar jalur setiap lajur dikira mengikut petua Scott. Bahagikan sisihan piawai sampel dengan punca kuasa lima bagi saiz sampel dalam lajur tersebut. Lengkung hanya dilukis dari nilai minimum hingga nilai maksimum yang dicerap.

Cuba tetapkan lebar jalur kepada 0.5 kali nilai asal untuk melihat butiran halus atau 2 kali nilai asal untuk melicinkan turun naik kecil. Puncak yang hilang selepas sedikit pelarasan mungkin terhasil daripada proses pelicinan. Bagi sampel kecil, paparkan setiap pemerhatian untuk menyemak data. Jika semua nilai dalam kumpulan sama, hanya penanda dipaparkan.
