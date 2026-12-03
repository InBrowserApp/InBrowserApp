## Apakah yang terkandung dalam kod bar GS1?

Satu imbasan kod bar GS1 boleh memberikan beberapa nilai. Setiap Pengecam Aplikasi (AI) GS1 menunjukkan jenis nilai yang menyusulinya. Dalam `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, AI (01) ialah GTIN, (17) ialah tarikh luput dalam format YYMMDD, (10) ialah nombor kelompok atau lot dan (21) ialah nombor siri. Setiap medan dipaparkan pada baris tersendiri, dan sifar di awal nilai dikekalkan.

## Tampal output pengimbas atau GS1 Digital Link

Tampal teks daripada pengimbas GS1-128, GS1 DataMatrix atau GS1 QR. Anda juga boleh menggunakan teks bercetak di bawah kod bar yang menunjukkan pengecam dalam kurungan. URL GS1 Digital Link seperti `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` boleh dihuraikan terus dalam pelayar. Gunakan **Salin medan** untuk menyimpan rekod nilai yang mudah dibaca.

## Semak sempadan medan dan tarikh

Jika ada medan lain selepas nilai yang panjangnya boleh berbeza, seperti nombor kelompok, output mentah menggunakan pemisah kumpulan. Jika pengimbas menggugurkan pemisah itu, gunakan teks dengan pengecam dalam kurungan atau ubah tetapan pengimbas supaya pemisah dihantar. Penghurai ini juga menerima `{GS}` sebagai tanda pemisah kumpulan yang dapat dilihat dalam output mentah. Bandingkan tarikh baik sebelum, AI (15), dan tarikh luput, AI (17), dalam [rujukan Pengecam Aplikasi GS1](https://ref.gs1.org/ai/).
