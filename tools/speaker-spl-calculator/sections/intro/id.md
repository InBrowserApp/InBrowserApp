## Seberapa keras suara di tempat duduk?

Cari sensitivitas pada lembar data dan pilih acuan yang sesuai. Masukkan jarak dari satu speaker dan daya yang diberikan kepadanya. Hasil memperkirakan tingkat tekanan suara SPL pada sumbu speaker. Masukkan target SPL untuk melihat watt yang dibutuhkan pada jarak sama.

Speaker dengan rating 90 dB pada 1 W dan 1 m menghasilkan sekitar **90 dB SPL pada 2 m dengan 4 W**. Menggandakan jarak mengurangi level sekitar 6 dB; melipatgandakan daya empat kali memulihkannya.

`L = S + 10 log₁₀(P) − 20 log₁₀(d)`

S adalah sensitivitas pada 1 W dan 1 m, P daya dalam watt dan d jarak dalam meter. Untuk target **80 dB SPL** pada 2 m dibutuhkan **0,4 W**. Puncak 10 dB lebih tinggi memerlukan daya sepuluh kali lipat.

## Mengapa rating 2,83 V penting?

Pada impedansi nominal 8 Ω, 2,83 V setara sekitar 1 W; pada 4 Ω sekitar 2 W. Speaker 4 Ω dengan rating 90 dB pada 2,83 V memiliki sensitivitas sekitar **87 dB pada 1 W**. Kalkulator memakai impedansi nominal untuk memperkirakan daya acuan.

`P = V² / R`

## Apa yang tidak dicakup perkiraan?

Model mengasumsikan satu sumber titik di medan bebas, di luar medan dekat. Pantulan, penempatan, frekuensi, dan beberapa speaker dapat mengubah hasil. Impedansi berubah menurut frekuensi dan clipping amplifier atau kompresi speaker dapat membatasi puncak. Watt hasil perhitungan tidak menentukan level aman atau kemampuan daya speaker.

Gunakan [kalkulator desibel](/id/tools/decibel-calculator/) untuk sumber suara independen atau [kalkulator daya headphone](/id/tools/headphone-power-calculator/) untuk headphone dengan rating dB/mW atau dB/V.
