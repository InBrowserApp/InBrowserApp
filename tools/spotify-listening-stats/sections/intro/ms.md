## Cara mendapatkan sejarah pendengaran Spotify

Dalam akaun Spotify anda, buka tetapan privasi dan minta muat turun data. Data akaun merangkumi sejarah penstriman terkini. Pilih sejarah penstriman lanjutan untuk tahun yang lebih lama. Apabila muat turun tersedia, buka ZIP di sini atau pilih fail JSON muzik bersama-sama. Contoh nama fail `StreamingHistory_music_0.json` atau `Streaming_History_Audio_2023-2024_0.json`.

Gunakan satu eksport pada satu masa. Muat turun yang bertindih boleh mengira mainan yang sama dua kali. Fail mungkin mengandungi alamat IP dan maklumat peranti. Alat ini membaca fail dalam pelayar tanpa menyambung ke akaun anda.

## Terokai pendengaran mengikut tahun

Pilih tahun untuk melihat jumlah bulanan dan sehingga sepuluh artis serta sepuluh lagu teratas mengikut masa mendengar. Pilih semua tahun untuk membandingkan jumlah tahunan. Salin ringkasan tempoh yang dipilih untuk menyimpannya di luar pelayar.

Masa diambil daripada `msPlayed` atau `ms_played`. Memainkan lagu selama 90 saat dan kemudian 30 saat menyumbang dua mainan dan dua minit. Lagu dikumpulkan mengikut artis dan tajuk, jadi rakaman dengan kredit dan tajuk yang sama berkongsi satu entri.

## Mengapa jumlah mungkin berbeza daripada Spotify Wrapped

Setiap mainan dengan masa lebih daripada sifar dikira, termasuk lagu yang dilangkau selepas beberapa saat. Seluruh tempoh dimasukkan ke dalam bulan main semula berakhir mengikut UTC. Lagu yang berakhir sejurus selepas tengah malam pada 1 Januari UTC dikira dalam tahun baharu. Wrapped mungkin menggunakan tempoh laporan dan peraturan pengiraan yang berbeza.

Laporan mengecualikan episod podcast, buku audio dan rekod tanpa tarikh sah, tempoh positif, artis atau tajuk lagu. Untuk hamparan baris demi baris, buka fail sejarah dalam [Penukar JSON → CSV](../json-to-csv-converter/). Untuk memeriksa senarai main yang disimpan, gunakan [Penukar M3U kepada CSV](../m3u-to-csv-converter/).
