## Berapa lama kapasitor terisi?

Masukkan hambatan dan kapasitansi, lalu pilih pengisian atau pengosongan. Atur waktu berlalu untuk memeriksa tegangan kapasitor saat itu. Masukkan tegangan target untuk mencari jeda hingga rangkaian melewati ambang tersebut. Kedua pembacaan ini independen.

Konstanta waktu RC adalah `τ = R × C`. Gunakan ohm dan farad untuk memperoleh detik. Dengan **10 kΩ dan 100 µF**, konstanta waktunya **1 s**. Menggandakan salah satu komponen menggandakan waktu untuk mencapai fraksi perubahan tegangan yang sama.

- **Pengisian** dari nol menuju suplai konstan mengikuti `V(t) = Vs × (1 − exp(−t/τ))`. Dengan suplai 5 V, kapasitor mencapai sekitar 3,161 V setelah 1 s dan melewati 3,3 V setelah sekitar 1,079 s.
- **Pengosongan** melalui resistor mengikuti `V(t) = V₀ × exp(−t/τ)`. Mulai dari 5 V, tersisa sekitar 1,839 V setelah 1 s. Pada kedua arah, mencapai setengah memerlukan sekitar 0,693 s dalam contoh ini.

## Mengapa lima konstanta waktu?

Setelah satu konstanta waktu, sekitar 63,2% perubahan tegangan selesai. Setelah lima, sekitar 99,33% selesai. Kurva ideal mendekati tegangan akhirnya secara asimtotis, jadi pilih target di antara nol dan tegangan penuh tanpa kedua ujungnya.

Untuk jeda RC, gunakan ambang peralihan input dari lembar data perangkat. Model mengasumsikan hambatan dan kapasitansi konstan tanpa kebocoran atau beban tambahan. Toleransi komponen dan beban dapat mengubah jeda. Untuk frekuensi potong dan fase filter, lihat [plot Bode RC dan RLC](../rc-rlc-bode-plot/).
