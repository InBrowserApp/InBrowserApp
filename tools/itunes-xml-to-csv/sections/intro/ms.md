## Eksport pustaka atau senarai main sebagai XML

Dalam app Muzik pada Mac, pilih **Fail → Pustaka → Eksport Pustaka**. Untuk mengeksport satu senarai main, pilih senarai itu, kemudian pilih **Fail → Pustaka → Eksport Senarai Main** dan tetapkan format kepada XML. Anda juga boleh membuka salinan sandaran lama bernama iTunes Music Library.xml. Pangkalan data iTunes dengan sambungan .itl atau pakej .musiclibrary perlu dieksport sebagai XML terlebih dahulu.

Pilih fail XML, semak pratonton lagu dan muat turun CSV. Anda tidak perlu mendaftar masuk atau mempunyai fail audio. Untuk senarai main M3U atau M3U8, gunakan [penukar M3U kepada CSV](../m3u-to-csv-converter/).

## Mengapakah bilangan baris boleh berubah?

Jika anda memilih semua lagu, setiap entri dalam kamus Tracks menghasilkan satu baris mengikut turutan dalam XML. Jika anda memilih senarai main, turutan baris mengikut senarai ID lagu di dalamnya. Contohnya, ID 42, 7 dan 42 menghasilkan tiga baris walaupun hanya ada dua lagu yang berbeza. Rujukan kepada lagu yang tidak ditemukan dikira dan dilangkau. Untuk senarai main pintar, penukar menggunakan item yang disimpan semasa eksport tanpa menjalankan semula peraturannya.

## Baca CSV dalam Excel

Isih mengikut kekerapan lagu dimainkan untuk mencari lagu yang kerap anda dengar atau mengikut tarikh ditambah untuk menyemak lagu yang baru ditambahkan. Medan kosong bermakna nilai itu tidak disertakan semasa eksport. Penilaian 80 pada skala 0–100 bersamaan dengan empat daripada lima bintang. Tempoh lagu dinyatakan dalam milisaat, jadi 180000 bermaksud tiga minit.

Import CSV dengan pengekodan UTF-8 dan koma sebagai pemisah. Tetapkan format ID sebagai teks. Tanda petik tunggal ditambah pada awal sel yang menyerupai formula sebagai langkah perlindungan. Laluan fail setempat tidak disertakan, tetapi sejarah pendengaran anda masih boleh mendedahkan maklumat peribadi. Semak fail sebelum berkongsi atau [tukar CSV kepada buku kerja Excel](../csv-to-xlsx-converter/).
