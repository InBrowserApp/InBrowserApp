## Cara menukar bingkai kepada kod masa SMPTE

Pilih kadar bingkai dan mod pengiraan daripada jujukan suntingan anda. Dalam **Bingkai kepada kod masa**, masukkan bilangan bingkai dan salin kod masa ke log rakaman, senarai kiu sari kata atau penanda garis masa. Gunakan **Kod masa kepada bingkai** untuk mencari nombor bingkai pada kedudukan tertentu. Anda boleh menampal keempat-empat medan kod masa bersama pemisah atau memasukkan kelapan-lapan digit secara berturutan.

Pengiraan bermula daripada bingkai 0 pada awal hari kod masa. Hasilnya meliputi satu kitaran 24 jam. Jika garis masa bermula pada `01:00:00:00`, gunakan **Kod masa kepada bingkai** untuk mencari nombor bingkai permulaan dan sasaran. Tolak nombor bingkai permulaan daripada nombor bingkai sasaran untuk mendapatkan jarak dari permulaan jujukan. Sebagai contoh, pada 25 fps, `01:00:10:00` terletak 250 bingkai selepas `01:00:00:00`.

## Drop-frame dan non-drop-frame pada 29.97 fps

Kod masa SMPTE menyatakan kedudukan bingkai dalam jam, minit, saat dan bingkai. Mod non-drop-frame (NDF) menggunakan semua nombor dan memisahkan medan bingkai dengan titik bertindih (`HH:MM:SS:FF`). Pada 29.97 fps, mod ini mengira menggunakan asas 30 bingkai bagi setiap saat kod masa. Akibatnya, bacaan kod masa semakin ketinggalan berbanding masa main balik sebenar.

Mod drop-frame (DF) memastikan kod masa lebih hampir dengan masa main balik. Pada 29.97 fps, pengiraan melangkau nombor `;00` dan `;01` pada permulaan setiap minit, kecuali minit 00, 10, 20, 30, 40 dan 50. Pada 59.94 fps, nombor `;00` hingga `;03` dilangkau pada permulaan minit yang sama. Semua bingkai video dikekalkan. Koma bernoktah sebelum medan bingkai (`HH:MM:SS;FF`) menandakan hasil dalam mod drop-frame. [Panduan kod masa Apple](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) menerangkan peraturan penomboran ini.

## Contoh penukaran

| Bilangan bingkai | Kadar bingkai dan mod | Kod masa SMPTE |
| ---------------: | --------------------- | -------------- |
|            1,799 | 29.97 fps DF          | `00:00:59;29`  |
|            1,800 | 29.97 fps DF          | `00:01:00;02`  |
|            1,800 | 29.97 fps NDF         | `00:01:00:00`  |
|           17,982 | 29.97 fps DF          | `00:10:00;00`  |
|            1,500 | 25 fps                | `00:01:00:00`  |

Gunakan kadar bingkai dan mod pengiraan yang ditunjukkan dalam Premiere Pro, Final Cut Pro, DaVinci Resolve atau spesifikasi penghantaran. Pada 23.976 fps, kod masa menggunakan 24 nombor bingkai bagi setiap saat kod masa. Cap masa sari kata seperti `00:01:00.500` menunjukkan masa berlalu sehingga milisaat. Semak format masa sebelum menyalin hasil ke dalam penyunting sari kata.
