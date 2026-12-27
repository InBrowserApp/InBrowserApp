## Bagaimana cara membaca plot Bland–Altman?

Gunakan dua metode untuk mengukur besaran yang sama dalam satuan yang sama. Tempel satu pasangan per baris dengan hasil metode A terlebih dahulu. Setiap pasangan harus independen dari pasangan lain. Sumbu horizontal menunjukkan rata-rata tiap pasangan. Sumbu vertikal menunjukkan selisih beserta tandanya. Jika `A − B` positif, hasil A lebih tinggi.

Pasangan pertama dalam contoh adalah 21 dan 20. Titiknya berada pada rata-rata 20,5 dan selisih 1. Beralih ke `B − A` mengubah selisih menjadi −1 tanpa mengubah rata-rata. CSV menyimpan nomor baris input asli agar Anda dapat menelusuri setiap titik ke hasil pengukurannya.

## Bagaimana cara menghitung batas kesepakatan 95%?

Bias adalah rata-rata semua selisih. Hitung varians sampel dari selisih dengan penyebut `n − 1`, lalu ambil akar kuadratnya untuk memperoleh simpangan baku sampel. Batas bawah adalah bias dikurangi 1,96 kali simpangan baku tersebut. Batas atas adalah bias ditambah 1,96 kali simpangan baku.

Pada 10 pasangan dalam contoh, biasnya 1 dan simpangan bakunya 2. Batas kesepakatan berkisar dari −2,92 hingga 4,92. Selisih pasangan terakhir adalah 6, di atas batas atas. Periksa hasil pengukuran asli dan cara pengambilannya sebelum memutuskan untuk mengeluarkan suatu pasangan.

## Apakah kedua metode dapat saling menggantikan?

Hasil pengukuran yang berkorelasi tinggi pun bisa berbeda sebesar nilai yang tetap. Sebelum melihat grafik, tentukan rentang selisih yang dapat diterima untuk keperluan Anda. Bandingkan rentang itu dengan kedua batas. Bias yang kecil bisa menyamarkan selisih yang besar pada masing-masing pasangan.

Jika selisih mendekati distribusi normal dan rata-rata serta sebarannya stabil di seluruh rentang pengukuran, sekitar 95% selisih individual diperkirakan berada di antara kedua batas ini. Batas kesepakatan berbeda dari interval kepercayaan untuk bias. Estimasi dari sampel kecil bisa kurang presisi. Pola titik yang miring atau melebar seperti kipas perlu diperiksa lebih lanjut. Pengukuran berulang pada objek yang sama memerlukan analisis yang memperhitungkan ketergantungan antarhasil pengukuran.
