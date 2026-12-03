## Bandingkan warna Lab target dengan hasil pengukuran

Gunakan kalkulator Delta E 2000 ini untuk memeriksa hasil pengukuran warna cetak uji, sampel kemasan, atau hasil produksi sekaligus. Buka CSV atau tempel baris dari spreadsheet. Setiap baris memasangkan satu target dengan satu sampel yang telah diukur. Kedua set nilai CIELAB harus berasal dari kondisi pengukuran yang sama, termasuk iluminan dan pengamat standar.

Pilih **Coba contoh** untuk melihat formatnya. Kolom yang wajib ada adalah `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a`, dan `measured_b`. Jika perlu, isi kolom `sample` dengan nama atau pengenal. Kolom dapat diurutkan dengan bebas.

## Periksa sampel berdasarkan toleransi

CIEDE2000 menggabungkan perubahan kecerahan, kroma, dan rona menjadi satu nilai perbedaan warna yang ditulis ΔE00. Nilai nol menunjukkan bahwa koordinat Lab yang dimasukkan sama. Gunakan toleransi yang disepakati untuk pekerjaan Anda. Misalnya, pasangan biru pada contoh memiliki ΔE00 2.0425. Pasangan ini perlu diperiksa jika toleransinya 2 dan masih dalam batas jika toleransinya 2.1. Pemeriksaan menggunakan hasil sebelum dibulatkan. Sampel dengan nilai yang persis sama dengan ambang masih dalam batas toleransi.

Aktifkan **Tampilkan baris yang perlu diperiksa** untuk menemukan sampel yang melebihi toleransi dan baris dengan nilai yang perlu diperbaiki. Perbedaan warna tidak dihitung jika koordinat Lab kosong atau tidak dapat dibaca.

## Unduh laporan perbedaan warna

CSV hasil memuat semua sampel, kedua set nilai Lab, toleransi, nilai ΔE00, dan statusnya. Filter hanya mengubah baris yang terlihat di layar. CSV unduhan selalu memuat seluruh sampel agar bisa dibagikan kepada pemasok atau disimpan bersama catatan pengukuran. Data diproses di browser Anda.

[Catatan implementasi dan data uji dari Sharma, Wu, dan Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
