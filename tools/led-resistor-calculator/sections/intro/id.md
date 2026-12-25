## Cara memilih resistor untuk LED

Masukkan tegangan suplai DC, tegangan maju satu LED pada arus yang diinginkan, arus dalam miliampere, dan jumlah LED identik yang disusun seri. Gunakan lembar data LED. Tegangan maju berbeda menurut komponen, arus, dan suhu, bahkan pada LED dengan warna sama.

Untuk suplai **5 V**, satu LED **2 V**, dan target **12 mA**, resistor menurunkan tegangan 3 V. Hambatan terhitung 250 Ω. Nilai E24 pertama yang sama atau lebih besar adalah **270 Ω**. Pada tegangan tersebut, arus sekitar 11,11 mA dan resistor mendisipasikan 33,33 mW.

## Rumus resistor seri dan nilai E24

Kurangi tegangan suplai dengan total tegangan LED. Bagi sisa tegangan dengan arus target dalam ampere menggunakan [hukum Ohm](/id/tools/ohms-law-calculator/). Dengan arus dalam miliampere, rumus ohm adalah `R = 1000 × (Vs − N × Vf) / I`. Jika suplai tidak mencukupi semua penurunan tegangan LED dan menyisakan tegangan untuk resistor, kurangi jumlah LED seri.

E24 adalah seri 24 nilai hambatan pilihan per dekade. Pembulatan ke atas menjaga perkiraan arus pada atau di bawah target dalam kondisi nominal. Gunakan [kalkulator kode warna resistor](/id/tools/resistor-color-code-calculator/) untuk memeriksa gelang komponen.

## Berapa rating daya yang diperlukan?

Daya resistor dalam watt adalah `P = V² / R`, dengan V tegangan pada resistor. Periksa tegangan suplai maksimum, tegangan maju LED minimum, dan hambatan minimum termasuk toleransi. Perhitungkan panas dan kurva penurunan rating pabrikan. Jangan jadikan arus maksimum absolut LED sebagai target.

Gunakan resistor terpisah untuk setiap rangkaian paralel. Kalkulator ini mencakup rangkaian indikator DC tegangan rendah. LED daya tinggi umumnya memerlukan driver arus konstan.
