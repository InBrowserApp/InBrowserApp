## Cara mengekstrak hiperpautan daripada dokumen Word

Pilih fail `.docx` tanpa penyulitan sehingga 32 MiB. Cari domain, frasa atau bahagian dokumen. Salin satu destinasi, semua destinasi sepadan satu setiap baris atau muat turun baris sepadan sebagai CSV. Fail asal tidak berubah.

Contohnya kontrak memaparkan **Lihat syarat** sedangkan destinasi sebenar ialah `https://example.org/terms`. Cari `example.org` untuk menyemak semua rujukan sebelum menerbitkan. Pautan berulang kekal berasingan supaya setiap lokasi dapat ditemui.

## Mencari pautan dalam Word

Bahagian dokumen ialah nama fail dalaman. Teks utama biasanya dalam `word/document.xml`. Pengepala seperti `word/header1.xml` dibaca sekali walaupun muncul pada beberapa halaman. Nombor perenggan bermula dengan 1 dalam setiap bahagian dan termasuk perenggan kosong serta sel jadual. Ia menerangkan struktur tersimpan, bukan nombor halaman cetak.

## Pautan manakah disertakan?

Alat membaca hiperpautan Word standard dalam teks utama, jadual, pengepala, pengaki, nota kaki dan nota hujung. Destinasi seperti `#Appendix` menunjuk kepada penanda buku dalam dokumen sama. Pautan e-mel mengekalkan awalan `mailto:` dan laluan relatif kekal relatif.

URL teks biasa, kod medan, pautan terus pada gambar atau bentuk dan teks dipadam tidak disertakan. Untuk alamat web yang kelihatan, tampal teks ke [pengekstrak URL](/ms/tools/url-extractor/). Untuk nota semakan gunakan [pengekstrak komen Word](/ms/tools/word-comment-extractor/).

Pelayar tidak melawat atau mengesahkan destinasi. Semak sebelum digunakan. Eksport CSV mungkin menambah apostrof untuk menghalang formula hamparan dijalankan. Salin destinasi terus untuk mengekalkan teks asal.
