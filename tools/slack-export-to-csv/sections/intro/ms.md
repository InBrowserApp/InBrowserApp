## Gabungkan saluran Slack dalam satu hamparan

Buka fail ZIP yang dieksport daripada ruang kerja Slack untuk menggabungkan fail JSON harian seperti `general/2024-01-01.json`. Nama folder mengenal pasti perbualan. Folder mesej langsung mungkin menggunakan ID sebagai nama. Hanya perbualan yang disertakan dalam eksport boleh ditukar.

Anda juga boleh memilih beberapa fail JSON harian serentak. Sertakan `users.json` atau `org_users.json` daripada ruang kerja yang sama untuk mencari nama pengirim. Jika folder tidak tersedia, lajur saluran memaparkan ID saluran yang terkandung dalam mesej. Jika ID itu juga tiada, lajur tersebut dibiarkan kosong. Jika tiada profil yang sepadan, semak ID pengirim.

## Cara mencari balasan dalam bebenang

Setiap baris mewakili satu mesej. Tapis mengikut saluran dan bandingkan `thread_ts` pada balasan dengan `ts` pada mesej asal. Contohnya, balasan dengan nilai `thread_ts` `1704067200.000100` merujuk kepada mesej yang mempunyai cap masa itu dalam saluran yang sama. Import kedua-dua lajur sebagai teks dalam Excel untuk mengekalkan semua digit. Lajur masa dalam format yang mudah dibaca menggunakan UTC.

CSV mengekalkan teks yang dieksport, termasuk kod sebutan Slack, serta nama fail jika ada. Mesej bot dan perkongsian fail turut disertakan. Peristiwa pentadbiran, rekod penyuntingan dan pemadaman, subjenis yang tidak disokong serta entri yang tidak mengikut format dikira sebagai rekod yang dilangkau. Alat ini tidak membina semula susun atur yang kompleks atau reaksi emoji. Baris mengikut urutan fail. Mesej mungkin berulang jika kandungan fail bertindih.

## Sebelum berkongsi CSV

Penukaran dilakukan pada peranti anda tanpa membuka pautan atau lampiran. Dalam CSV berkod UTF-8, tanda petik tunggal ditambah pada awal teks yang mungkin ditafsirkan sebagai formula oleh aplikasi hamparan. Semak sama ada teks mesej mengandungi butiran peribadi dan gunakan [alat penyuntingan maklumat sensitif dalam lajur CSV](../csv-column-redactor/) untuk membuang pengecam. Untuk struktur JSON yang lain, cuba [penukar JSON kepada CSV](../json-to-csv-converter/).
