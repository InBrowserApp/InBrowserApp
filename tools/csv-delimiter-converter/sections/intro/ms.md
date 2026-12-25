## Tukar pemisah CSV tanpa memecahkan kandungan sel

Tampal jadual atau buka fail CSV, TSV atau teks. Semak pemisah input dan bilangan lajur. Jika fail menggunakan koma sebagai tanda perpuluhan atau mengandungi pelbagai tanda baca, pilih sendiri pemisah input. Pengesanan automatik mungkin tersilap, terutamanya jika jadual hanya mempunyai satu baris atau satu lajur. Untuk fail TSV, penukar menggunakan tab sebagai pemisah melainkan anda memilih pemisah lain atau fail mengandungi arahan yang menetapkan pemisah lain.

Pilih pemisah output yang diperlukan oleh aplikasi destinasi. Dalam mod automatik, penukar menukar CSV yang dipisahkan dengan koma kepada TSV. Jika input menggunakan tab, koma bernoktah atau garis menegak sebagai pemisah, output menggunakan koma. Salin teks selepas penukaran atau muat turun fail. Data anda diproses secara setempat dalam pelayar anda.

## Tukar koma bernoktah kepada koma dalam fail yang dieksport daripada Excel

Sesetengah tetapan rantau menggunakan koma sebagai tanda perpuluhan dan koma bernoktah sebagai pemisah lajur. Contohnya, baris `001;"Lee, Sam";12,50` menjadi `001,"Lee, Sam","12,50"` dalam CSV yang dipisahkan dengan koma. Nama dan harga masing-masing kekal dalam satu sel. Menggantikan setiap koma atau koma bernoktah secara manual boleh mengubah nilai tersebut.

Penukar mengekalkan baris pertama, medan kosong, baris kosong dan pemisah baris dalam sel yang diapit tanda petikan. Jika medan yang diapit tanda petikan mengandungi aksara tanda petikan berganda, penukar menulis aksara itu dua kali. Penukar juga mungkin mengapit kandungan sel dengan tanda petikan jika terdapat pemisah lain yang lazim digunakan atau ruang di awal atau akhir kandungan. Nombor, tarikh dan formula kekal sebagai teks semasa penukaran.

## Perkara yang perlu disemak sebelum mengimport

Fail yang dimuat turun menggunakan UTF-8. Arahan Excel seperti `sep=;` pada awal fail menetapkan pemisah input dan tidak disertakan dalam hasil penukaran. Untuk input, gunakan fail UTF-8 atau fail UTF-16 dengan tanda tertib bait (BOM). Output yang dipisahkan dengan tab menggunakan tanda petikan mengikut format CSV. Pastikan aplikasi yang anda gunakan untuk mengimport data menyokong medan yang diapit tanda petikan.

Apabila membuka fail teks, aplikasi hamparan mungkin membuang sifar di hadapan nombor atau mengira hasil formula. Import pengecam sebagai teks dan semak nilai daripada sumber yang tidak dipercayai sebelum membukanya dalam hamparan. Gunakan [Penyunting CSV](/ms/tools/csv-editor/) untuk menyunting sel satu demi satu, [Penukar CSV / TSV ke XLSX](/ms/tools/csv-to-xlsx-converter/) untuk menghasilkan buku kerja Excel atau [Penukar Senarai Dipisahkan Koma](/ms/tools/comma-separated-list-converter/) untuk menukar satu senarai.
