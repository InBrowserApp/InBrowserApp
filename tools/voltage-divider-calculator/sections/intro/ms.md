## Cara mengira pembahagi voltan

Pilih nilai yang tidak diketahui. Masukkan voltan input dan kedua-dua perintang, atau voltan output sasaran dan satu perintang. R1 menyambungkan bekalan ke nod output, manakala R2 menyambungkan nod itu ke bumi. Pilih Ω, kΩ atau MΩ di sebelah setiap rintangan mengikut nilai komponen anda.

Tanpa beban, arus yang sama mengalir melalui kedua-dua perintang. Output ialah voltan merentasi R2.

`Vout = Vin × R2 / (R1 + R2)`

Contohnya, input 5 V dengan R1 dan R2 masing-masing 10 kΩ menghasilkan **2.5 V**. Untuk mendapatkan 2 V daripada 5 V dengan R1 pada 15 kΩ, pilih R2. Rintangan bawah yang diperlukan ialah **10 kΩ**.

## Mengapa output turun apabila berbeban

Beban rintangan RL dari output ke bumi disambung selari dengan R2. Gantikan R2 dalam formula dengan `R2 × RL / (R2 + RL)`. Bagi dua perintang 10 kΩ di atas, penambahan beban 10 kΩ mengurangkan rintangan cabang bawah kepada 5 kΩ. Output turun kepada kira-kira **1.667 V** dan bekalan membekalkan kira-kira 0.333 mA.

Apabila mencari R2, rintangan cabang bawah yang diperlukan ialah `R1 × Vout / (Vin − Vout)`. Nilainya mesti lebih kecil daripada RL. Jika tidak, tiada nilai R2 positif yang terhingga dapat mencapai sasaran.

## Memilih nilai perintang praktikal

Model ini menganggap sumber DC yang ideal dan rintangan tetap. Gunakan pembahagi untuk isyarat atau rujukan. Peranti yang menarik arus berubah-ubah boleh mengubah voltan dengan ketara. Periksa toleransi perintang dan had input sebelum menyambungkan perkakasan.

Gunakan [hukum Ohm](/tools/ohms-law-calculator/) untuk memeriksa pelesapan kuasa atau terokai susut voltan individu dalam [Makmal Litar DC](/tools/dc-circuit-lab/).
