## Cara menyemak pautan Markdown dalam folder

Pilih folder repositori atau dokumentasi yang mengandungi fail Markdown dan aset yang dipautkan. Penyemak mengimbas pautan dan imej Markdown, termasuk pautan rujukan dan pautan ke tajuk dalam fail yang sama. Buka fail sumber yang disenaraikan untuk setiap masalah, kemudian cari dan baiki pautan. Fail yang dipilih dibaca terus dalam pelayar anda.

## Cara laluan relatif dan pautan tajuk berfungsi

Pautan seperti `../images/logo.png` ditafsirkan relatif kepada lokasi fail Markdown yang mengandunginya. Laluan yang bermula dengan / dikira dari folder yang dipilih, mengikut peraturan pautan repositori GitHub. Jika sasaran ialah fail Markdown, penyemak mengesahkan sauh tajuk gaya GitHub, termasuk akhiran bagi tajuk berulang. URL luar dilangkau. Bagi fail selain Markdown, penyemak mengesahkan kewujudan fail.

## Cara membaiki pautan Markdown yang rosak

Semak ejaan serta huruf besar dan kecil dalam nama fail dan folder. Gunakan `%20` bagi ruang dalam destinasi pautan. Jika tajuk tidak ditemui, padankan bahagian selepas `#` dengan tajuk dalam fail Markdown sasaran. Jika pautan menuju ke luar folder yang dipilih, pilih folder akar projek yang mengandungi sasaran tersebut dan semak semula.
