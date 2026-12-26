## Mod pemasa 555 yang manakah patut digunakan?

Pilih **Astabil** untuk isyarat berulang, seperti LED berkelip atau penjana nada. Pilih **Monostabil** untuk satu denyut selepas pencetus. Masukkan setiap nilai rintangan dan kapasitans pemasaan, kemudian pilih unitnya. Graf menunjukkan keluaran ideal pada pin 3. Kitar tugas ialah peratusan setiap tempoh apabila keluaran berada pada aras tinggi.

## Frekuensi dan kitar tugas astabil

Dalam pengayun NE555 biasa, RA menghubungkan bekalan positif kepada pin nyahcas 7. RB menghubungkan pin 7 kepada pin 2 dan 6 yang disambungkan bersama. Kapasitor disambungkan dari titik itu ke bumi. Kapasitor dicas melalui kedua-dua perintang dari satu pertiga hingga dua pertiga voltan bekalan dan dinyahcas melalui RB.

Dengan rintangan dalam ohm dan kapasitans dalam farad, masa adalah dalam saat. Masa tinggi ialah `ln(2) × (RA + RB) × C` dan masa rendah ialah `ln(2) × RB × C`. Jumlah kedua-duanya ialah tempoh; frekuensi ialah songsangan tempoh. Bahagikan masa tinggi dengan tempoh untuk mendapatkan nisbah kitar tugas.

Untuk **10 kΩ, 47 kΩ dan 10 µF**, keluaran kekal tinggi selama kira-kira 395.1 ms dan rendah selama 325.8 ms. Hasilnya ialah **1.387 Hz** dan kitar tugas **54.81%**. Dengan nilai perintang positif, kitar tugas litar ini sentiasa melebihi 50% kerana pengecasan mengambil masa lebih lama daripada nyahcas.

## Lebar denyut monostabil

Dalam mod satu denyut, perintang menghubungkan bekalan kepada pin 6 dan 7 dan kapasitor menghubungkan titik itu ke bumi. Denyut rendah yang singkat pada pin 2 memulakan selang pemasaan. Kapasitor dicas dari sifar hingga dua pertiga voltan bekalan. Denyut keluaran berlangsung selama `ln(3) × R × C`, yang sering dibundarkan kepada `1.1 × R × C`. Dengan 10 kΩ dan 10 µF, masanya kira-kira **109.86 ms**.

Anggaran ini mengandaikan ambang ideal dan litar standard tanpa diod pengarah. Toleransi komponen, kebocoran kapasitor dan kelewatan pensuisan mempengaruhi pemasaan sebenar. Semak helaian data peranti anda. Gunakan [kalkulator pemalar masa RC](../rc-time-constant-calculator/) untuk meneroka voltan kapasitor atau [kalkulator perintang LED](../led-resistor-calculator/) untuk memilih perintang pengehad arus.
