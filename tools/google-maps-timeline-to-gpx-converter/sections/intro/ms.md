## Cara menukar Garis Masa Google Maps kepada GPX

Gunakan eksport Garis Masa pada telefon anda. Pada Android, cari Garis Masa di bawah Lokasi dalam Tetapan.

**iPhone** · Google Maps → Tetapan → Lokasi dan privasi / Kandungan peribadi

Nama menu mungkin berbeza mengikut versi. Buka `Timeline.json` atau `location-history.json` yang terhasil di sini. Penukar membaca secara setempat tanpa meminta peta.

Biarkan tarikh kosong untuk seluruh fail, atau pilih tarikh mula atau akhir dan gunakan julat itu. Kedua-dua tarikh disertakan dan menggunakan UTC. Semak julat masa, kemudian muat turun trek GPX 1.1. Anda boleh memeriksanya dalam [Pemapar GPX](/ms/tools/gpx-viewer/) atau [menukarnya kepada CSV](/ms/tools/gpx-to-csv-converter/) untuk hamparan.

## Kedudukan dan masa apakah yang disertakan?

Penukar membaca sampel `timelinePath` daripada `semanticSegments` atau senarai entri peringkat teratas. Sesetengah eksport menyimpan titik seperti `35.68°, 139.76°` dengan masanya sendiri. Yang lain menggunakan `geo:35.68,139.76` dan ofset minit dari permulaan segmen.

Contohnya, segmen yang bermula pada `2024-03-01T00:55:00+01:00` bermula pada 23:55 UTC 29 Februari. Titik sepuluh minit kemudian jatuh pada 1 Mac jam 00:05 UTC. Penapis 1 Mac hanya memasukkan titik yang kemudian.

## Mengapa terdapat jurang dalam trek?

Setiap laluan kekal berasingan. Titik tidak sah atau ditapis juga memulakan jeda. Lawatan, ringkasan aktiviti dan data Takeout lama `Records.json` tidak disertakan. Penukar tidak meneka kedudukan yang hilang atau membina semula jalan antara sampel.

Fail yang dimuat turun boleh mendedahkan rumah atau tempat kerja anda. Gunakan [Pemangkas Trek GPX](/ms/tools/gpx-track-trimmer/) untuk membuang titik hujung sensitif sebelum berkongsi.
