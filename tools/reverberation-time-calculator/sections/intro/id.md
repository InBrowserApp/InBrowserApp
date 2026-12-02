## Perkirakan waktu dengung ruangan

RT60 adalah waktu yang diperlukan agar level bunyi turun 60 dB setelah sumber berhenti berbunyi. Masukkan **Panjang**, **Lebar**, dan **Tinggi** bagian dalam ruangan berbentuk balok dalam meter atau kaki. Tentukan koefisien penyerapan bunyi untuk **Lantai**, **Plafon**, dan **Dinding**. Perkiraan dan kurva peluruhan diperbarui saat Anda mengubah data ruangan.

## Pilih koefisien penyerapan bunyi

Koefisien 0 berarti permukaan memantulkan seluruh bunyi, dan 1 berarti permukaan menyerap seluruh bunyi. Ambil nilai dari data produk pada pita oktaf yang sama, misalnya 500 Hz. Kolom **Dinding** mewakili keempat dinding. Jika ada campuran material, hitung rata-rata koefisien dengan bobot berdasarkan luas permukaan setiap material. Pada ruangan 6 × 4 × 2,7 m dengan koefisien 0,15 untuk lantai, 0,10 untuk plafon, dan 0,20 untuk dinding, luas serapan bunyi ekuivalen adalah 16,8 m². Perkiraannya sekitar 0,62 s dengan Sabine dan 0,57 s dengan Eyring.

## Bandingkan perkiraan Sabine dan Eyring

Sabine memperkirakan RT60 dengan rumus `0.161 × V / A`. `V` adalah volume dalam meter kubik dan `A` adalah jumlah hasil kali luas setiap permukaan dengan koefisiennya. Eyring menggunakan `0.161 × V / [−S × ln(1 − A/S)]`, dengan `S` sebagai luas total seluruh permukaan. Kedua hasil berdekatan saat penyerapan rata-rata rendah. Selisihnya membesar saat penyerapan meningkat. Setiap kurva peluruhan menunjukkan level bunyi relatif sejak sumber berhenti berbunyi hingga level mencapai −60 dB.

## Pahami model ruangan

Kedua rumus mengasumsikan bunyi tersebar di seluruh ruangan dan penyerapan tersebar pada permukaannya. Perhitungan menggunakan penyerapan permukaan pada satu pita frekuensi dan mengabaikan penyerapan di udara. Pada ruangan nyata, laju peluruhan dapat berbeda menurut frekuensi atau posisi, terutama di dekat resonansi frekuensi rendah. Gunakan perkiraan ini untuk membandingkan penanganan akustik, lalu verifikasi hasilnya dengan pengukuran di ruangan yang sudah selesai.
