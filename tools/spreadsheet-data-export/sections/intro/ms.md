## Eksport lembaran kerja kepada format mudah alih

Buka fail .xlsx, .xlsm, .xltx atau .xltm, .numbers setempat atau lepaskannya ke dalam pengeksport. Pilih lembaran kerja berdasarkan nama asalnya, termasuk lembaran kerja tersembunyi, dan pilih CSV, TSV, JSON atau Markdown. Pratonton hasil, salin atau muat turun fail UTF-8 yang dinamakan mengikut buku kerja dan lembaran kerja. Mengganti atau menutup fail membatalkan kerja yang belum selesai dan membuang muat turun sebelumnya. Pemapar XLSX juga menawarkan tindakan Eksport lembaran kerja untuk lembaran semasa.

Julat sel lalai ialah segi empat tepat terkecil yang mengandungi nilai tersimpan atau formula. Sel dan baris kosong dalam segi empat tepat itu kekal dalam hasil. Anda boleh memasukkan julat lain, seperti A1:D20, dan memilih Gunakan julat. Lembaran kosong menghasilkan fail teks kosong atau tatasusunan JSON kosong melainkan anda memilih julat secara jelas.

## Tukar Apple Numbers kepada CSV

Buka arkib `.numbers` tanpa penyulitan daripada Numbers 3 atau lebih baharu. Setiap jadual muncul secara berasingan dengan nama lembaran dan jadualnya. Contohnya, lembaran Budget dengan jadual Income dan Expenses menghasilkan dua fail CSV apabila semua jadual dimuat turun sebagai ZIP. Untuk menyalin satu jadual, pilihnya dalam senarai dan kekalkan pilihan CSV. Anda juga boleh memasukkan julat lebih kecil seperti `A1:D20`.

Tarikh berformat merangkumi masa. Tempoh dinyatakan dalam hari, jadi 12 jam ialah 0.5. Formula menggunakan hasil tersimpan. CSV tidak merangkumi reka letak, carta dan gaya asal. Untuk menyimpan beberapa jadual bersama dalam buku kerja, gunakan [penukar Numbers kepada Excel](../numbers-to-xlsx-converter/).

## Eksport semua lembaran Excel kepada CSV dalam satu ZIP

Buka buku kerja yang mengandungi beberapa lembaran kerja dan pilih **Muat turun semua lembaran sebagai CSV (ZIP)**. ZIP mengandungi satu fail CSV bagi setiap lembaran kerja, dengan nama fail mengikut nama tab lembaran. Contohnya, buku kerja dengan tab January dan February menghasilkan `January.csv` dan `February.csv` dalam satu muat turun. Aksara yang tidak boleh digunakan dalam nama fail akan digantikan, dan nombor ditambah jika nama bertindih.

Arkib ini turut merangkumi lembaran kerja tersembunyi dan kosong. Setiap CSV menggunakan julat data lalai lembaran kerja masing-masing, dengan nilai sel berformat dan teks UTF-8. Untuk mengeksport sebahagian daripada satu lembaran atau memilih format atau mod nilai yang lain, gunakan pilihan eksport bagi lembaran kerja tersebut.

## Pilih cara nilai dan pengepala diwakili

Teks berformat mengikut format nombor yang disokong, mengekalkan tarikh yang dipaparkan dan format nombor dengan sifar di hadapan jika tersedia. Format yang bergantung pada tetapan wilayah mungkin berbeza daripada Excel. Nilai tersimpan mengekalkan nombor dan boolean; tarikh kekal sebagai nombor siri buku kerja tanpa diberikan zon waktu. Sel teks mengekalkan teksnya dalam kedua-dua mod. Formula menggunakan hasil tersimpan tanpa pengiraan semula. Hasil tersimpan yang tiada menjadi sel kosong, dengan notis dalam antara muka. Ralat hamparan kekal sebagai rentetan yang boleh dibaca seperti #DIV/0!.

Import lajur sebagai teks apabila perlu mengekalkan ID seperti `00123` atau rentetan yang bermula dengan `=`. CSV dan TSV mengapit medan yang mengandungi pemisah, tanda petikan atau pemisah baris dengan tanda petikan. JSON ialah tatasusunan bagi tatasusunan baris: baris pertama kekal dalam data, pengepala berulang atau kosong tidak menjadi kunci objek, dan sel kosong menggunakan null. Markdown boleh menggunakan baris pertama sebagai pengepala atau menambah pengepala kosong di atas semua baris data. Tanda baca Markdown, HTML, garis tegak dan pemisah baris sel diloloskan atau diwakili dengan selamat. Muat turun menggunakan UTF-8 tanpa tanda tertib bait; pilih UTF-8 apabila mengimport ke aplikasi lain.

## Pemprosesan setempat dan keserasian

Buku kerja anda kekal dalam pelayar ini dan tidak dimuat naik atau disimpan oleh alat ini. Makro, skrip dan sambungan data luaran tidak dijalankan atau dikemas kini. Baris dan lajur tersembunyi disertakan dalam julat yang dipilih. Sel bercantum tidak dikembangkan menjadi nilai berulang. Carta, imej, komen dan gaya buku kerja bukan sebahagian daripada format teks ini.

Buku kerja yang disulitkan, rosak atau tidak disokong memaparkan ralat yang jelas. Mengeksport data yang banyak boleh melebihi kapasiti memori pelayar. Alat ini mengeksport data tersimpan; ia tidak menyunting buku kerja atau menjamin bahawa aplikasi hamparan lain akan mentafsir medan teks biasa dengan cara yang sama.
