## Berapa daya yang dibutuhkan headphone?

Cari sensitivitas dan impedansi nominal headphone berkabel. Pilih satuan pada spesifikasi. **dB/mW** menunjukkan tingkat tekanan suara (SPL) pada 1 miliwatt. **dB/V** pada 1 volt RMS. Pilihan menentukan penafsiran angka yang dimasukkan, dan hasil menunjukkan sensitivitas setara dalam satuan lain. Jika spesifikasi hanya mencantumkan dB, tanyakan kepada produsen apakah pengukuran dilakukan pada 1 mW atau 1 V.

Masukkan level target dan headroom untuk puncak singkat. Misalnya 80 dB SPL dengan headroom 20 dB membutuhkan keluaran yang mampu mencapai 100 dB SPL. Ini contoh pemilihan amplifier. Paparan terus-menerus pada level tinggi dapat merusak pendengaran.

## Dari sensitivitas ke miliwatt dan volt

Headphone 100 dB/mW dan 32 Ω memerlukan **1 mW per kanal** untuk mencapai 100 dB SPL, setara sekitar 0,179 V RMS dan 5,59 mA RMS. Sensitivitas setaranya 114,95 dB/V. Pada impedansi sama, headphone 100 dB/V memerlukan 1 V RMS atau 31,25 mW untuk level yang sama.

Misalkan R impedansi dalam ohm dan L target SPL ditambah headroom. Untuk sensitivitas S dalam dB/mW, hitung daya P dalam miliwatt. Untuk dB/V, kurangi dahulu `10 × log₁₀(1000 / R)` dari rating untuk memperoleh S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Membandingkan DAC atau amplifier headphone

Bandingkan hasil dengan rating amplifier per kanal pada impedansi yang sama. Rating daya pada 32 Ω saja tidak menunjukkan tegangan amplifier pada 300 Ω. Tegangan dan arus adalah nilai setara RMS pada level terpilih. Puncak gelombang sesaat dapat lebih tinggi.

Perkiraan menganggap headphone sebagai beban resistif. Impedansi dan sensitivitas dapat berubah menurut frekuensi, pemasangan, dan metode pengukuran. Hasil tidak mengukur paparan atau memprediksi posisi tombol volume. Gunakan [kalkulator hukum Ohm](/id/tools/ohms-law-calculator/) untuk rating listrik atau [kalkulator desibel](/id/tools/decibel-calculator/) untuk menggabungkan level suara independen.
