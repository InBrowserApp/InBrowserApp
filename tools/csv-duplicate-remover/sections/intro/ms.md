## Cara membuang baris pendua daripada CSV

Tampal julat hamparan atau buka fail UTF-8. Semak pemisah dalam pratonton, terutama apabila data mengandungi koma perpuluhan. Ubah pengesanan automatik jika lajur kelihatan salah. Matikan **Baris pertama ialah pengepala** jika rekod pertama mengandungi data. Baris kosong dilangkau, tetapi pemisah baris dalam tanda petikan kekal dalam medannya.

**Seluruh baris** membandingkan setiap medan. Untuk mencari pesanan atau kenalan berulang, pilih **Lajur terpilih** dan pilih ID pesanan atau alamat e-mel. Pilih beberapa lajur sebagai kunci gabungan, seperti ID pesanan dan kod item. Jika mana-mana medan terpilih kosong, baris itu dikekalkan berasingan agar rekod tidak berkaitan tidak digabungkan.

## Rekod mana patut dikekalkan?

Katakan baris ialah `A7,Tea,2`, `B8,Coffee,1` dan `A7,Tea,5`. Ketiga-tiganya berbeza sebagai seluruh baris. Padanan pada lajur pertama dengan mengekalkan kejadian terakhir meninggalkan `B8,Coffee,1` diikuti `A7,Tea,5`. Paparan yang dibuang mengandungi `A7,Tea,2`. Terakhir bermaksud terakhir dalam input, jadi semak urutan sebelum menggunakannya untuk kemas kini.

Padanan adalah tepat. Huruf besar kecil, ruang dan sifar di hadapan penting. `007` dan `7` kekal berbeza. Gunakan [editor CSV](/ms/tools/csv-editor/) untuk membetulkan entri tidak konsisten sebelum membandingkan.

## Semak dan eksport

Beralih antara baris dikekalkan dan dibuang untuk melihat sepuluh baris pertama setiap kumpulan. Salin atau muat turun mengeksport semua baris kumpulan aktif mengikut urutan sumber, dengan pemisah sama dan pengepala pilihan. Tanda petikan mungkin berubah. Teks seperti formula dikekalkan, jadi import fail yang tidak dikenali sebagai teks ke dalam hamparan.

Pemprosesan kekal dalam pelayar ini. Hadnya 256 KiB teks UTF-8, 100 lajur dan 50,000 sel termasuk pengepala. Untuk membersihkan beberapa eksport bersama, [gabungkan fail CSV](/ms/tools/merge-csv-files/) terlebih dahulu.
