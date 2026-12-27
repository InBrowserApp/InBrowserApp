## Memilih lebar jejak PCB

Masukkan arus berterusan, ketebalan kuprum dan kenaikan suhu yang dibenarkan. Bandingkan lapisan luar dan dalam sebelum menghalakan jejak kuasa. Untuk memeriksa jejak sedia ada, pilih **Cari arus** dan masukkan lebar paling sempit dalam mm atau mil. Satu mil ialah 0.001 inci atau 0.0254 mm.

Tolak suhu persekitaran daripada suhu sasaran jejak. Jika suhu persekitaran 40 °C dan sasaran 50 °C, masukkan 10 °C. Berat kuprum dinyatakan dalam auns setiap kaki persegi. Pratetap menggunakan 35 µm bagi setiap oz/ft². Pilih ketebalan tersuai jika pengilang menetapkan ketebalan siap yang berbeza.

## Contoh jejak 2 A

Dengan kuprum 35 µm dan kenaikan 10 °C, anggaran lebar ialah **0.78144 mm** pada lapisan luar dan **2.0329 mm** pada lapisan dalam. Model menganggap jejak permukaan lebih mudah membebaskan haba. Bundarkan lebar ke atas mengikut grid penghalaan dan semak bahagian paling sempit dalam [pemapar Gerber](../gerber-viewer/).

## Formula dan had

Padanan lengkung IPC-2221 yang lazim ialah `I = k × ΔT^0.44 × A^0.725`. Arus I dalam ampere, ΔT dalam darjah Celsius dan luas keratan rentas kuprum A dalam mil persegi. Pekali k ialah 0.048 untuk lapisan luar dan 0.024 untuk lapisan dalam. Untuk mencari lebar, kira luas dan bahagikan dengan ketebalan kuprum dalam mil.

Kalkulator menandakan ekstrapolasi apabila lebar melebihi 400 mil, arus melebihi 35 A di luar atau 17.5 A di dalam, kenaikan di luar 10–100 °C atau kuprum di luar 0.5–3 oz/ft². Walaupun dalam julat ini, satah berdekatan, aliran udara, via dan binaan papan boleh mengubah suhu. Semak reka bentuk penting menggunakan panduan IPC-2152 dan uji papan sebenar.

Anggaran terma ini tidak menetapkan susut voltan yang boleh diterima. Jejak panjang mungkin memerlukan lebih banyak kuprum. Gunakan [hukum Ohm](../ohms-law-calculator/) untuk menyemak susut voltan daripada rintangan jejak yang diketahui.
