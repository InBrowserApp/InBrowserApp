## Cara membaca laporan JUnit XML

Muat turun artifak XML daripada tugas CI atau pilih laporan ujian setempat. Contohnya Maven Surefire sering menulis `TEST-*.xml` dalam `target/surefire-reports`. Dengan pytest, jalankan `pytest --junitxml=report.xml` dan buka fail yang terhasil. Pilih satu laporan UTF-8 pada satu masa.

Pilih bilangan status untuk menapis hasil. Cari mengikut nama ujian, kelas atau suite. Kembangkan kes yang mempunyai butiran untuk memeriksa mesej, jejak tindanan atau output yang ditangkap. Salin yang diperlukan sahaja dan semak rahsia dalam log sebelum berkongsi.

## Apakah maksud status ujian?

Pemapar membaca elemen `testcase` di bawah satu `testsuite` atau koleksi `testsuites`, termasuk suite bersarang. Contohnya kes `test_total` dengan `<failure message="Expected 42"/>` dikira sebagai satu ujian gagal. Nilai `time` `0.25` bermaksud suku saat.

- `failure` biasanya menunjukkan asersi yang tidak dipenuhi.
- `error` sering menunjukkan pengecualian tidak dijangka atau masalah persediaan.
- `skipped` menandakan ujian yang tidak dijalankan.
- Kes tanpa ketiga-tiga elemen anak dikira lulus. Jika beberapa muncul, error didahulukan, kemudian failure dan skipped.

## Mengapa jumlah mungkin berbeza daripada papan pemuka CI?

Bilangan berasal daripada kes dalam fail ini, bukan jumlah dalam atribut suite. Nama pendua dikira berasingan. Papan pemuka CI mungkin menggabungkan beberapa fail atau mengumpulkan cubaan semula. Atribut status dan sambungan cubaan semula khusus pelari tidak ditafsirkan. Hanya output yang dilampirkan terus pada kes dipaparkan. Laporan yang hanya mempunyai jumlah suite tiada hasil individu untuk dipaparkan.

Untuk mencari log konsol berasingan, gunakan [Pemapar Log Teks](/ms/tools/text-log-viewer/). Untuk struktur XML, gunakan [XML kepada JSON](/ms/tools/xml-to-json-converter/).
