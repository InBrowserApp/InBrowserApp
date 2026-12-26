## Berapa kuasa diperlukan fon kepala?

Cari kepekaan dan impedans nominal fon kepala berwayar. Pilih unit pada helaian spesifikasi. **dB/mW** menunjukkan aras tekanan bunyi (SPL) pada 1 miliwatt. **dB/V** menunjukkannya pada 1 volt RMS. Pilihan menentukan tafsiran nombor yang dimasukkan dan hasil menunjukkan kepekaan setara dalam unit lain. Jika spesifikasi hanya menyatakan dB, semak dengan pengeluar sama ada ukuran dibuat pada 1 mW atau 1 V.

Masukkan tahap sasaran dan ruang untuk puncak singkat. Contohnya 80 dB SPL dengan ruang 20 dB memerlukan output yang mampu mencapai 100 dB SPL. Ini contoh pemilihan penguat. Pendedahan berterusan pada tahap tinggi boleh merosakkan pendengaran.

## Daripada kepekaan kepada miliwatt dan volt

Fon kepala 100 dB/mW dan 32 Ω memerlukan **1 mW setiap saluran** untuk mencapai 100 dB SPL, bersamaan kira-kira 0.179 V RMS dan 5.59 mA RMS. Kepekaan setara ialah 114.95 dB/V. Pada impedans yang sama, fon kepala 100 dB/V memerlukan 1 V RMS atau 31.25 mW untuk tahap sama.

Biarkan R ialah impedans dalam ohm dan L sasaran SPL bersama ruang puncak. Bagi kepekaan S dalam dB/mW, kira kuasa P dalam miliwatt. Bagi dB/V, tolak dahulu `10 × log₁₀(1000 / R)` untuk mendapatkan S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Membandingkan DAC atau penguat fon kepala

Bandingkan hasil dengan rating penguat setiap saluran pada impedans sama. Rating kuasa 32 Ω sahaja tidak menunjukkan voltan penguat pada 300 Ω. Voltan dan arus ialah nilai setara RMS bagi tahap dipilih. Puncak gelombang serta-merta boleh lebih tinggi.

Anggaran menganggap fon kepala sebagai beban rintangan. Impedans dan kepekaan boleh berubah mengikut frekuensi, kesesuaian dan kaedah pengukuran. Hasil tidak mengukur pendedahan atau meramalkan tetapan tombol suara. Gunakan [kalkulator hukum Ohm](/ms/tools/ohms-law-calculator/) untuk rating elektrik atau [kalkulator desibel](/ms/tools/decibel-calculator/) untuk menggabungkan aras bunyi bebas.
