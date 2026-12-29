## Cara mengeksport sejarah pendengaran Spotify ke Excel

Minta data anda dalam tetapan privasi akaun Spotify. Data akaun termasuk sejarah penstriman terkini. Untuk rekod yang lebih lama, minta sejarah penstriman lanjutan. Buka ZIP yang dimuat turun di sini atau pilih semua fail JSON sejarah penstriman sekali gus. Cari nama seperti `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` dan `Streaming_History_Audio_2023-2024_0.json`.

Muat turun CSV dan bukanya dalam Excel atau Google Sheets. Jika semuanya muncul dalam satu lajur, import sebagai UTF-8 dengan koma sebagai pembatas. Setiap kali lagu atau episod dimainkan, satu baris direkodkan. Ini termasuk ulangan dan rekod dengan tempoh sifar milisaat. Gunakan satu eksport pada satu masa untuk mengelakkan kiraan berganda daripada muat turun yang bertindih.

## Apakah maksud satu baris?

Cap masa menunjukkan waktu main balik tamat dalam UTC. Eksport biasa merekodkan waktu hingga ke minit. Tempoh merujuk kepada masa sebenar anda mendengar tanpa mengira panjang lagu. Contohnya, `90000` milisaat bersamaan dengan 90 saat. Untuk membandingkan artis tanpa menyertakan podcast, pilih `track` sahaja dalam lajur `type`. Dalam jadual pangsi, kumpulkan data mengikut `artist_or_show`, jumlahkan nilai `ms_played` dan bahagi dengan `3600000` untuk memperoleh jumlah jam.

## Medan kosong dan privasi

Sel dibiarkan kosong jika maklumat tiada atau formatnya tidak sah. Rekod tanpa masa tamat yang sah atau bilangan bulat milisaat yang tidak negatif akan dilangkau. CSV tidak menyertakan medan akaun, alamat IP, peranti dan lokasi. Semak fail sebelum berkongsi kerana rekod ini masih boleh mendedahkan tabiat mendengar anda. Apostrof melindungi teks yang mungkin ditafsirkan sebagai formula oleh hamparan.

Untuk kedudukan dan jumlah bulanan, gunakan [Statistik Pendengaran Spotify](../spotify-listening-stats/). Untuk menyimpan buku kerja Excel, gunakan [CSV ke XLSX](../csv-to-xlsx-converter/).
