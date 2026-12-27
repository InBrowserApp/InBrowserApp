## Kapan menggunakan uji peringkat bertanda Wilcoxon

Bandingkan dua pengukuran pada orang atau objek yang sama, misalnya skor sebelum dan sesudah pelatihan. Tempel dua kolom tanpa judul dan letakkan setiap pasangan pada baris yang sama. Mengurutkan hanya satu kolom akan merusak pasangan. Untuk kelompok terpisah, gunakan [uji Mann–Whitney U](../mann-whitney-u-test-calculator/), yang juga disebut uji jumlah peringkat Wilcoxon.

Uji peringkat bertanda menggunakan tanda dan besar relatif perubahan. Uji ini mengasumsikan pasangan saling independen dan distribusi selisih simetris. Di bawah hipotesis nol, distribusi tersebut berpusat di nol. Untuk memperkirakan **rata-rata perubahan** dan interval kepercayaannya, pertimbangkan [uji t berpasangan](../paired-t-test-calculator/).

## Cara membaca jumlah peringkat

Pada contoh, skor kedua dikurangi skor pertama menghasilkan 4, 2, −1, 5, 3, 1, 2, dan 0. Buang nol dan urutkan tujuh nilai mutlak selisih dari terkecil. Dua perubahan dengan besar 1 berbagi peringkat 1 dan 2, sehingga masing-masing mendapat peringkat rata-rata 1,5.

Perubahan negatif menyumbang 1,5 pada W−. Jumlah peringkat positif adalah W+ = 26,5. Jumlah peringkat yang lebih kecil adalah W = 1,5 dan nilai p dua sisi eksak adalah 0,046875. Menukar kolom menukar W+ dan W−, sedangkan W dan nilai p tetap.

## Mengapa nilai p dapat berbeda antar kalkulator

Untuk hingga 50 selisih bukan nol, kalkulator ini mempertahankan peringkat yang sama dan menghitung semua penetapan tanda yang sama mungkin di bawah hipotesis nol. Pada contoh, 6 dari 128 penetapan menghasilkan jumlah peringkat lebih kecil yang tidak melebihi 1,5. Dengan sangat sedikit pasangan, nilai p dapat besar meskipun semua perubahan searah.

Untuk sampel lebih besar, kalkulator menggunakan pendekatan normal dengan varians yang disesuaikan untuk peringkat sama dan koreksi kontinuitas 0,5 ke arah rata-rata. Perangkat lunak lain mungkin mempertahankan nol saat memberi peringkat atau tidak memakai koreksi. Nilai p kecil menunjukkan bukti yang menentang hipotesis nol, bukan ukuran besar atau pentingnya perubahan secara praktis.
