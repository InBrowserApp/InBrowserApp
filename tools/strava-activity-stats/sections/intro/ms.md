## Cara memuat turun sejarah aktiviti Strava

Di laman web Strava, buka **Settings → My Account**. Di bahagian muat turun data akaun, pilih **Get Started** dan minta arkib anda. Buka pautan dalam e-mel, ekstrak fail yang dimuat turun dan pilih `activities.csv` daripada folder utama. Fail GPX tunggal atau hamparan yang disimpan selepas nama lajur diubah tidak boleh digunakan.

Fail anda diproses dalam pelayar ini. Anda tidak perlu log masuk atau memautkan akaun di sini. Ringkasan tidak menyertakan nama, perihalan atau laluan aktiviti. Semak angka dan label jenis aktiviti sebelum berkongsi salinan.

## Bandingkan tahun dan jenis sukan

Pilih tahun untuk melihat pecahan aktiviti mengikut jenis sukan atau pilih sukan untuk membandingkan beberapa tahun. Gunakan kedua-dua penapis untuk melihat aktiviti larian atau berbasikal bagi satu musim sahaja. Tahun diambil daripada tarikh yang dieksport tanpa pelarasan zon waktu. Setiap baris dikira sekali walaupun dua baris merekodkan latihan yang sama.

Contohnya, larian sejauh 5 km dan kayuhan sejauh 20 km memberikan jumlah jarak 25 km, iaitu kira-kira 15.53 batu. Jika anda memilih larian sahaja, jarak yang dipaparkan ialah 5 km. Untuk menyemak satu laluan yang direkodkan, buka fail berkenaan dalam [pemapar FIT](../fit-viewer/).

## Apakah ukuran yang diambil kira?

Fail eksport standard mempunyai dua lajur jarak. Alat ini menggunakan lajur kedua yang merekodkan jarak dalam meter supaya nilai yang telah dibundarkan untuk paparan tidak digunakan. Masa bergerak dikira berdasarkan bilangan saat anda bergerak, tanpa mengambil kira tempoh berhenti yang direkodkan oleh Strava. Masa dipaparkan dalam jam, minit dan saat (`hh:mm:ss`). Contohnya, `01:30:00` bermaksud satu jam setengah. Jumlah pendakian ialah hasil tambah semua kenaikan aras dalam meter tanpa menolak penurunan. Unit bagi setiap jumlah ditukar sebelum pembundaran.

Baris yang tiada ID aktiviti berangka, tahun empat digit atau jenis aktiviti akan dilangkau. Ukuran yang tiada atau tidak sah dikecualikan daripada jumlah ukuran berkenaan sahaja. Senaman setempat masih boleh dikira sebagai aktiviti walaupun tiada jarak direkodkan. Untuk melihat hubungan antara masa dengan jarak bagi satu larian, gunakan [kalkulator pace larian](../running-pace-calculator/).
