## Semak fail pemasangan PCB sebelum membuat pesanan

Buka senarai komponen PCB (BOM) dan senarai penempatan komponen (CPL) yang sepadan, yang juga dikenali sebagai fail pick-and-place atau centroid. Alat ini memadankan kod rujukan komponen seperti `R1`, `C12` dan `U3`. Alat ini memaparkan kod yang hanya terdapat dalam satu fail, menandakan kod berulang dalam mana-mana fail dan menyemak sama ada baris penempatan mengandungi koordinat X dan Y dalam bentuk angka.

Gunakan fail yang dieksport daripada semakan papan yang sama dan untuk set komponen yang hendak dipasang. Fail dibaca terus dalam pelayar pada peranti anda.

## Baca hasil perbandingan

- **Tiada dalam CPL** bermakna terdapat komponen dalam BOM yang tiada baris penempatan sepadan. Semak sama ada tapak komponen (footprint) dikecualikan semasa mengeksport kedudukan atau kod rujukannya sudah berubah.
- **Tiada dalam BOM** bermakna terdapat baris penempatan yang tiada entri komponen sepadan. Semak sama ada kedua-dua fail berasal daripada semakan reka bentuk dan varian pemasangan yang sama.
- **Kod rujukan berulang** bermakna kod yang sama muncul lebih daripada sekali dalam satu fail. Gunakan nombor baris dalam hasil untuk mencari entri berulang, termasuk pengulangan dalam baris BOM yang mengandungi beberapa komponen.
- **Koordinat X/Y tiada atau tidak sah** bermakna satu baris penempatan mempunyai koordinat yang kosong atau tidak boleh dibaca. Nilai sifar dan negatif adalah sah jika menggunakan titik asal penempatan papan anda.

Titik ujian, tanda penjajaran (fiducial) atau komponen bertanda DNP (jangan pasang) mungkin sengaja disenaraikan dalam satu fail sahaja. Gunakan hasil perbandingan untuk memilih perbezaan yang perlu dibetulkan. Semak putaran, sisi papan dan nombor komponen dalam penyunting PCB atau dengan perkhidmatan pemasangan.

## Sediakan fail eksport BOM dan penempatan

Pilih fail CSV, TSV atau XLSX. Untuk CPL, anda juga boleh menggunakan fail kedudukan teks daripada KiCad. Antara tajuk lajur yang lazim ialah `Designator`, `Reference` dan `Ref` untuk kod rujukan, serta `Mid X` / `Mid Y` atau `PosX` / `PosY` untuk koordinat penempatan. Bagi fail XLSX, alat ini menggunakan lembaran kerja pertama yang mempunyai lajur yang diperlukan.

Satu sel BOM seperti `R1, R2, R3` dikira sebagai tiga kod rujukan. Pilih jadual penempatan yang mempunyai satu kod bagi setiap baris. Cuba fail contoh untuk melihat bagaimana baris BOM yang mengumpulkan beberapa kod, baris penempatan yang berulang dan koordinat yang tidak lengkap dipaparkan dalam hasil perbandingan.

[Keperluan fail pick-and-place JLCPCB](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Dokumentasi eksport penyunting PCB KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
