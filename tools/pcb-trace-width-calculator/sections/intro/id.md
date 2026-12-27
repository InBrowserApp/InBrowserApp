## Memilih lebar jalur PCB

Masukkan arus kontinu, ketebalan tembaga, dan kenaikan suhu yang diizinkan. Bandingkan lapisan luar dan dalam sebelum merutekan jalur daya. Untuk memeriksa jalur yang ada, pilih **Cari arus** dan masukkan lebar tersempit dalam mm atau mil. Satu mil adalah 0,001 inci atau 0,0254 mm.

Kurangi suhu target jalur dengan suhu lingkungan. Jika suhu lingkungan 40 °C dan target 50 °C, masukkan 10 °C. Berat tembaga dinyatakan dalam ons per kaki persegi. Pilihan bawaan menggunakan 35 µm per oz/ft². Pilih ketebalan khusus jika produsen menentukan ketebalan akhir yang berbeda.

## Contoh jalur 2 A

Dengan tembaga 35 µm dan kenaikan 10 °C, perkiraan lebarnya **0,78144 mm** pada lapisan luar dan **2,0329 mm** pada lapisan dalam. Model mengasumsikan jalur permukaan lebih mudah melepas panas. Bulatkan lebar ke atas sesuai kisi perutean dan periksa bagian tersempit di [penampil Gerber](../gerber-viewer/).

## Rumus dan batas

Pendekatan kurva IPC-2221 yang umum adalah `I = k × ΔT^0.44 × A^0.725`. Arus I dalam ampere, ΔT dalam derajat Celsius, dan luas penampang tembaga A dalam mil persegi. Koefisien k adalah 0,048 untuk lapisan luar dan 0,024 untuk lapisan dalam. Untuk mencari lebar, hitung luas lalu bagi dengan ketebalan tembaga dalam mil.

Kalkulator menandai ekstrapolasi jika lebar melebihi 400 mil, arus melebihi 35 A di luar atau 17,5 A di dalam, kenaikan di luar 10–100 °C, atau tembaga di luar 0,5–3 oz/ft². Bahkan dalam rentang ini, bidang di dekatnya, aliran udara, via, dan konstruksi papan dapat memengaruhi suhu. Periksa desain penting dengan panduan IPC-2152 dan uji papan sebenarnya.

Perkiraan termal ini tidak menentukan penurunan tegangan yang dapat diterima. Jalur panjang mungkin membutuhkan lebih banyak tembaga. Gunakan [hukum Ohm](../ohms-law-calculator/) untuk memeriksa penurunan tegangan dari resistansi jalur yang diketahui.
