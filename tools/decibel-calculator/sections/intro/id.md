## Cara menjumlahkan desibel

Dua kipas independen yang masing-masing menghasilkan 60 dB di meja Anda menghasilkan sekitar **63,01 dB** bersama-sama. Sepuluh kipas serupa menghasilkan 70 dB. Desibel memakai skala logaritmik, sehingga menggandakan energi suara menambah sekitar 3 dB. Ini tidak berarti suara terdengar dua kali lebih keras.

Masukkan tingkat setiap sumber secara terpisah pada posisi dengar yang sama. Tambahkan baris untuk sumber lain. Kalkulator mengubah setiap tingkat menjadi rasio linear, menjumlahkan rasio, lalu mengubahnya kembali ke desibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Sumber lebih pelan mungkin berpengaruh kecil. Gabungan 70 dB dan 60 dB menghasilkan sekitar 70,41 dB, hanya 0,41 dB di atas sumber yang lebih keras.

## Cara mengurangi kebisingan latar

Ukur total saat peralatan menyala, lalu matikan dan ukur latar tanpa memindahkan meter. Untuk total 65 dB dan latar 60 dB, selisihnya 5 dB, tetapi peralatan saja menyumbang sekitar **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Total harus melebihi latar. Selisih di bawah 3 dB membuat perkiraan peka terhadap kesalahan pengukuran. Coba lagi saat ruangan lebih tenang.

## Bacaan apa yang dapat digabungkan?

Gunakan sumber independen yang bersamaan dengan referensi, pembobotan frekuensi, dan waktu perataan yang sama. Misalnya, gunakan dB(A) untuk semua bacaan dan hasilnya. Hindari mencampur bacaan berbobot A dan C.

Sinyal terkunci fase dapat saling memperkuat atau meniadakan. Pengukuran pada periode berurutan memerlukan perataan waktu untuk perhitungan paparan. Untuk pengukuran ruangan, lihat [Kalkulator Waktu Dengung](/id/tools/reverberation-time-calculator/) dan [Kalkulator Mode Ruangan](/id/tools/room-mode-calculator/).
