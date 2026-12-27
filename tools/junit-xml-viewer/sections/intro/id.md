## Cara membaca laporan JUnit XML

Unduh artefak XML dari pekerjaan CI atau pilih laporan pengujian lokal. Misalnya Maven Surefire sering menulis `TEST-*.xml` di `target/surefire-reports`. Dengan pytest, jalankan `pytest --junitxml=report.xml` dan buka file hasilnya. Pilih satu laporan UTF-8 setiap kali.

Pilih jumlah status untuk memfilter hasil. Cari berdasarkan nama tes, kelas, atau suite. Perluas kasus yang memiliki detail untuk memeriksa pesan, stack trace, atau keluaran yang ditangkap. Salin hanya yang diperlukan dan periksa rahasia dalam log sebelum berbagi.

## Apa arti status tes?

Penampil membaca elemen `testcase` di bawah satu `testsuite` atau koleksi `testsuites`, termasuk suite bersarang. Misalnya kasus `test_total` dengan `<failure message="Expected 42"/>` dihitung sebagai satu tes gagal. Nilai `time` `0.25` berarti seperempat detik.

- `failure` biasanya menunjukkan asersi yang tidak terpenuhi.
- `error` sering menunjukkan pengecualian tak terduga atau masalah penyiapan.
- `skipped` menandai tes yang tidak dijalankan.
- Kasus tanpa ketiga elemen anak itu dihitung lulus. Jika beberapa muncul, error didahulukan, lalu failure, kemudian skipped.

## Mengapa total bisa berbeda dari dasbor CI?

Jumlah berasal dari kasus dalam file ini, bukan total pada atribut suite. Nama duplikat dihitung terpisah. Dasbor CI dapat menggabungkan beberapa file atau mengelompokkan percobaan ulang. Atribut status dan ekstensi percobaan ulang khusus runner tidak ditafsirkan. Hanya keluaran yang melekat langsung pada kasus yang ditampilkan. Laporan yang hanya berisi total suite tidak memiliki hasil individual untuk ditampilkan.

Untuk mencari log konsol terpisah, gunakan [Penampil Log Teks](/id/tools/text-log-viewer/). Untuk struktur XML, gunakan [XML ke JSON](/id/tools/xml-to-json-converter/).
