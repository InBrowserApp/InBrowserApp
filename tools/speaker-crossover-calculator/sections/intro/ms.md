## Cara mengira nilai komponen crossover pasif dua hala

Masukkan frekuensi crossover dalam hertz dan impedans setiap pemacu dalam ohm. Jika anda mempunyai lengkung impedans, gunakan magnitud impedans berhampiran titik crossover sebagai anggaran. Impedans nominal hanya memberikan anggaran kasar. Rintangan arus terus yang diukur dengan multimeter mungkin jauh berbeza.

Kedua-dua cabang disambungkan kepada keluaran penguat yang sama. Dua bulatan di sebelah kiri setiap rajah ialah terminal masukan. Segi empat tepat di sebelah kanan mewakili pemacu sebagai beban berintangan. Induktor (L) disambung secara bersiri dengan woofer untuk melemahkan frekuensi tinggi. Kapasitor (C) disambung secara bersiri dengan tweeter untuk melemahkan frekuensi rendah. Bagi penapis tertib kedua, satu komponen tambahan disambung secara selari dengan setiap pemacu.

## Penapis manakah yang patut dipilih?

Aras isyarat menurun sebanyak 6 dB per oktaf bagi penapis tertib pertama dan 12 dB per oktaf bagi kedua-dua jenis penapis tertib kedua. Kecerunan ini berlaku dalam jalur henti yang jauh daripada titik crossover. Pada frekuensi crossover, aras setiap cabang turun kira-kira 3 dB bagi penapis tertib pertama atau Butterworth tertib kedua. Bagi Linkwitz–Riley tertib kedua, penurunannya kira-kira 6 dB setiap cabang.

Contohnya, pada 2,500 Hz dengan woofer 8 Ω dan tweeter 6 Ω, penapis Butterworth tertib kedua menggunakan **induktor 0.7203 mH secara bersiri dan kapasitor 5.627 µF secara selari** dengan woofer. Bagi tweeter, gunakan **kapasitor 7.503 µF secara bersiri dan induktor 0.5402 mH secara selari**.

## Formula dan batasan praktikal

Dengan frekuensi sudut `ω = 2πf` dan rintangan cabang `R`, gunakan `L = R/ω` untuk woofer dan `C = 1/(ωR)` untuk tweeter bagi penapis tertib pertama. Bagi tertib kedua, gunakan `L = R/(ωQ)` dan `C = Q/(ωR)` pada setiap cabang. Gunakan `Q = 1/√2` untuk Butterworth dan `Q = 0.5` untuk Linkwitz–Riley. Formula ini memberikan induktans dalam henry dan kapasitans dalam farad.

Pada frekuensi crossover, beza fasa antara kedua-dua keluaran penapis tertib kedua yang ideal ialah 180°. Bagi Linkwitz–Riley tertib kedua dengan pusat akustik kedua-dua pemacu yang sejajar, kekutuban salah satu pemacu biasanya diterbalikkan. Kekutuban yang sesuai bergantung pada respons dan kedudukan pemacu. Semak frekuensi crossover minimum dan kecerunan yang disyorkan untuk tweeter, kadaran komponen serta beban penguat. Ukur respons pembesar suara selepas dipasang kerana impedans, kepekaan dan rintangan gegelung mempengaruhi hasilnya.

Gunakan [kalkulator reaktans](../reactance-calculator/) untuk menyemak komponen pada frekuensi tertentu dan [kalkulator SPL pembesar suara](../speaker-spl-calculator/) untuk menganggarkan aras bunyi di tempat mendengar.
