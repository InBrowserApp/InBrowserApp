## Cara mengira nilai perintang L-pad untuk tweeter

Jika kepekaan tweeter melebihi kepekaan woofer sebanyak 3 dB dalam keadaan ujian yang sama, mulakan dengan pengecilan isyarat sebanyak 3 dB. Masukkan impedans pemacu yang berkenaan dan nilai pengecilan yang dikehendaki sebagai nombor positif. Dengan menganggap beban hanya mempunyai rintangan, kalkulator mencari dua nilai perintang yang mengekalkan impedans masukan supaya sama dengan impedans pemacu.

Sambungkan L-pad selepas penapis laluan tinggi pada [crossover pembesar suara](../speaker-crossover-calculator/). Dua bulatan di sebelah kiri ialah terminal masukan. Sambungkan R1 secara siri dengan pemacu dan R2 secara selari terus merentasi kedua-dua terminal pemacu. Dalam rajah, Z menandakan pemacu. L-pad tidak menggantikan penapis laluan tinggi.

## Contoh pemacu 8 Ω

Untuk pengecilan isyarat sebanyak 6 dB, gunakan perintang kira-kira 3.99 Ω secara siri dan 8.04 Ω secara selari. Apabila kuasa 10 W masuk ke litar, R1 melesapkan kira-kira 4.99 W sebagai haba, R2 melesapkan kira-kira 2.50 W dan pemacu menerima kira-kira 2.51 W.

Untuk menyemak komponen yang anda miliki, pilih “Semak perintang” dan masukkan nilai sebenar. Apabila nilai R1 ialah 4 Ω dan R2 ialah 8 Ω, pemacu yang sama menerima separuh voltan masukan. Pengecilan isyarat ialah kira-kira 6.02 dB dan impedans masukan ialah 8 Ω.

## Formula dan kadaran kuasa

Bagi pengecilan isyarat A dalam desibel dan impedans pemacu Z, nisbah voltan ialah `k = 10^(−A/20)`. Nilai perintang yang ideal ialah `R1 = Z(1 − k)` dan `R2 = Zk/(1 − k)`. Bagi nilai lain, gabungan selari R2 dan Z membentuk bahagian bawah [pembahagi voltan](../voltage-divider-calculator/). Tambahkan nilai R1 kepada impedans setara gabungan itu untuk mendapatkan impedans masukan.

Impedans sebenar pemacu berubah mengikut frekuensi. Semak beban pada crossover dan penguat, ukur tindak balas frekuensi dan ambil kira toleransi komponen. Gunakan perintang kuasa dengan penyejukan yang mencukupi dan kadaran kuasa yang melebihi pelesapan kuasa yang dikira. Ikut panduan pengeluar untuk mengurangkan had kuasa mengikut keadaan operasi.
