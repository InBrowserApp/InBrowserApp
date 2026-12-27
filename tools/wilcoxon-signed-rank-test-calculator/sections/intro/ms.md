## Bila menggunakan ujian pangkat bertanda Wilcoxon

Bandingkan dua pengukuran pada orang atau objek yang sama, contohnya skor sebelum dan selepas latihan. Tampal dua lajur tanpa pengepala dan letakkan setiap pasangan pada baris yang sama. Menyusun hanya satu lajur akan merosakkan padanan. Untuk kumpulan berasingan, gunakan [ujian Mann–Whitney U](../mann-whitney-u-test-calculator/), juga dikenali sebagai ujian jumlah pangkat Wilcoxon.

Ujian pangkat bertanda menggunakan tanda dan saiz relatif perubahan. Ia mengandaikan pasangan saling bebas dan taburan perbezaan adalah simetri. Di bawah hipotesis nol, taburan itu berpusat pada sifar. Untuk menganggarkan **perubahan min** dan selang keyakinannya, pertimbangkan [ujian t berpasangan](../paired-t-test-calculator/).

## Cara membaca jumlah pangkat

Dalam contoh, skor kedua ditolak skor pertama menghasilkan 4, 2, −1, 5, 3, 1, 2 dan 0. Buang sifar dan susun tujuh nilai mutlak perbezaan dari kecil ke besar. Dua perubahan bersaiz 1 berkongsi pangkat 1 dan 2, jadi setiap satu mendapat pangkat purata 1.5.

Perubahan negatif menyumbang 1.5 kepada W−. Jumlah pangkat positif ialah W+ = 26.5. Jumlah pangkat yang lebih kecil ialah W = 1.5 dan nilai p dua hala tepat ialah 0.046875. Menukar lajur akan menukar W+ dengan W−, tetapi W dan nilai p kekal sama.

## Mengapa nilai p boleh berbeza antara kalkulator

Bagi sehingga 50 perbezaan bukan sifar, kalkulator ini mengekalkan pangkat seri dan mengira semua penetapan tanda yang sama kebarangkaliannya di bawah hipotesis nol. Dalam contoh, 6 daripada 128 penetapan menghasilkan jumlah pangkat lebih kecil yang tidak melebihi 1.5. Dengan pasangan yang sangat sedikit, nilai p boleh besar walaupun semua perubahan sehala.

Bagi sampel lebih besar, kalkulator menggunakan penghampiran normal dengan varians dilaraskan untuk pangkat seri dan pembetulan kesinambungan 0.5 ke arah min. Perisian lain mungkin mengekalkan sifar semasa pemangkatan atau meninggalkan pembetulan. Nilai p kecil menunjukkan bukti menentang hipotesis nol; ia tidak mengukur saiz atau kepentingan praktikal perubahan.
