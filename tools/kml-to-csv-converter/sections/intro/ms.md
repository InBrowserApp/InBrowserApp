## Cara menukar koordinat Google Earth kepada CSV

Buka fail KML atau KMZ dan semak beberapa baris pertama. Setiap koordinat mendapat satu baris. Jika fail mengandungi beberapa jenis, pilih Titik untuk mengeksport pin sahaja, atau Laluan untuk menyenaraikan bucu di sepanjang laluan. Muat turun CSV dan bukanya dalam Excel atau hamparan lain. Untuk semakan visual, gunakan [pemapar KML dan KMZ](../kml-viewer/).

KML menyenaraikan longitud dahulu. Contohnya, `-122.4,37.8,12` menjadi latitud `37.8`, longitud `-122.4` dan altitud `12` meter. Altitud yang tiada dibiarkan kosong. Nilai disalin seperti direkodkan, tanpa pelarasan bagi rupa bumi atau mod altitud.

## Mengapa penanda tempat muncul lebih daripada sekali?

Laluan dengan sepuluh bucu menghasilkan sepuluh baris. CSV mengekalkan nama dan laluan folder bersama setiap koordinat. Lajur `placemark`, `part` dan `vertex` bermula pada 1 supaya anda boleh memulihkan susunan asal walaupun nama berulang. Poligon menggunakan gelang 0 untuk bahagian luar dan gelang 1, 2 dan seterusnya untuk lubang. Koordinat penutup dikekalkan jika ada. Masa trek dipadankan dengan koordinat mengikut kedudukan.

CSV UTF-8 menggunakan koma dan nama lajur bahasa Inggeris yang tetap. Teks yang boleh memulakan formula hamparan ditambah tanda petikan tunggal di hadapan. Koordinat negatif kekal sebagai nombor. Untuk memplot semula baris, buka CSV dalam [peta koordinat](../csv-excel-coordinate-map/).

## Data apakah yang disertakan?

Penukaran berjalan dalam pelayar anda. Untuk KMZ, penukar membaca dokumen KML utama dan mengutamakan `doc.kml` pada akar arkib. Pautan rangkaian tidak diikuti. Gaya, imej, penerangan dan atribut tersuai tidak disertakan. Untuk mengekalkan geometri sebagai ciri peta, cuba [KML kepada GeoJSON](../kml-geojson-converter/).

Dokumen KML utama boleh mencapai 8 MiB dengan sehingga 100,000 koordinat. Nama, laluan folder dan masa yang berulang dihadkan kepada jumlah 8 juta aksara. Untuk peta yang lebih besar, eksport folder satu demi satu daripada Google Earth.
