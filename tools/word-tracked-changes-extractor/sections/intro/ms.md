## Eksport perubahan yang dijejak daripada Word ke Excel

Pilih fail Word `.docx` yang masih menyimpan rekod semakan. Cari nama penyemak, frasa atau jenis perubahan. **Salin senarai** menyalin perubahan yang sepadan sebagai teks biasa. **Muat turun CSV** menyimpan semua padanan, termasuk baris yang belum dipaparkan. Buka CSV dalam Excel untuk mengisih rekod mengikut pengarang atau tarikh. Dokumen asal kekal pada peranti anda tanpa sebarang perubahan.

Contohnya, penyemak menggantikan **30 hari** dengan **45 hari** dalam kontrak. Word mungkin merekodkan pemadaman “30 hari” dan penyisipan “45 hari” secara berasingan. Cari **hari** untuk melihat kedua-dua rekod. Apabila teks dialihkan, Word juga boleh merekodkan dua entri, satu di lokasi asal dan satu lagi di lokasi baharu.

## Cara membaca senarai perubahan

Setiap baris mewakili satu petikan teks yang perubahannya dijejak. Word boleh membahagikan satu suntingan kepada beberapa petikan. Nama pengarang dan tarikh dipaparkan seperti yang disimpan dalam fail. Kedua-dua medan ini mungkin kosong. Bahagian dokumen merujuk kepada nama fail dalaman, contohnya `word/document.xml`. Dalam setiap bahagian, nombor perenggan bermula dengan 1 dan merangkumi perenggan kosong serta perenggan dalam sel jadual. Penomboran ini berasingan daripada nombor halaman dan senarai.

Alat ini membaca teks dalam isi dokumen, pengepala, pengaki, nota kaki dan nota hujung. Perubahan pemformatan, perubahan struktur seperti pemadaman baris jadual dan komen tidak disertakan. Senarai kosong tidak semestinya bermakna dokumen itu tiada perubahan. Untuk membaca maklum balas bertulis, gunakan [alat pengekstrak komen Word](/ms/tools/word-comment-extractor/).

## Bolehkah saya mendapatkan semula perubahan yang telah diterima?

Selepas anda menerima atau menolak perubahan dan menyimpan dokumen, Word biasanya memadamkan rekod perubahan tersebut. Jika anda mempunyai kedua-dua draf, [bandingkan dokumen Word](/ms/tools/compare-word-documents/) untuk melihat perbezaan ayat. Untuk menyediakan salinan berasingan bagi tujuan perkongsian, lihat pilihan dalam [alat pembersih dokumen Word](/ms/tools/word-document-cleaner/).

Medan CSV yang boleh dianggap sebagai formula oleh aplikasi hamparan mungkin diawali dengan tanda petik tunggal sebagai langkah perlindungan. Fail yang dieksport mungkin mengandungi teks yang telah dipadam dan nama penyemak. Semak fail sebelum berkongsi.
