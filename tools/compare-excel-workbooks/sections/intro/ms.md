## Cara membandingkan dua buku kerja Excel

Pilih fail lama di bawah **Buku kerja asal** dan versi baharu di bawah **Buku kerja dikemas kini**. Perbandingan bermula secara automatik. Alat ini menyemak lembaran kerja yang sama namanya, termasuk lembaran tersembunyi, dan membandingkan sel pada alamat yang sama. Anda boleh menggunakan fail XLSX dan XLSM tanpa memuat naiknya.

Tapis laporan mengikut lembaran kerja atau jenis perubahan. Pilih **Muat turun laporan CSV penuh** untuk mengeksport semua perbezaan, termasuk yang di luar penapis semasa. CSV mengasingkan formula daripada nilai tersimpan dan menambah tanda apostrof di hadapan teks formula supaya hamparan membacanya sebagai teks.

## Cari perubahan formula walaupun jumlahnya sama

Cuba contoh belanjawan. Dalam `Budget!B4`, formula asal ialah `=SUM(B2:B3)` dan formula yang dikemas kini ialah `=B2+B3`. Kedua-duanya menghasilkan `1500`, namun formulanya berubah. Jika formula kekal sama tetapi hasil tersimpannya berubah, laporan menyenaraikan perubahan nilai. Sel dengan kedua-dua perubahan dikira sekali sebagai perubahan formula.

Fail Excel boleh mengandungi hasil tersimpan daripada pengiraan terakhir. Alat ini membaca hasil itu tanpa mengira semula formula. Jika hasil tiada atau lapuk, kira semula dan simpan buku kerja dalam Excel sebelum membandingkannya lagi. Apabila Excel menyimpan formula sekali untuk julat sel, teks seperti `"Q1"` dalam formula boleh disalah anggap sebagai rujukan sel. Semak perubahan yang tidak dijangka pada formula kongsi ini dalam Excel.

## Apa berlaku apabila baris atau lembaran kerja berpindah?

Urutan lembaran kerja tidak penting. Lembaran yang ditukar nama muncul sebagai lembaran yang dibuang dan lembaran yang ditambah. Setiap satu disenaraikan sekali. Alat ini membandingkan sel hanya pada lembaran yang terdapat dalam kedua-dua fail. Menyisipkan baris boleh mengubah banyak alamat. Untuk jadual yang disusun berbeza dalam setiap fail, gunakan [Bandingkan Fail Excel dan CSV](../compare-excel-csv/) untuk memadankan rekod mengikut ID.

## Apakah yang diliputi perbandingan?

Laporan membandingkan nilai tersimpan dan jenisnya, termasuk nombor dan teks, serta ungkapan formula. Tanda petikan membezakan teks daripada nombor dalam pratonton. Tarikh dipaparkan sebagai nombor siri Excel yang mendasarinya. Pemformatan, carta, komen, makro, keterlihatan lembaran dan perubahan reka letak tidak termasuk dalam perbandingan. Fail yang dilindungi kata laluan mesti dibuka kuncinya dahulu. Buka mana-mana versi dalam [Pemapar XLSX](../xlsx-viewer/) untuk memeriksa reka letaknya.
