## Membuat 250 Ω dengan resistor standar

Misalkan rangkaian memerlukan 250 Ω dan Anda memiliki kit resistor E24. Masukkan `250`, pilih Ω dan E24. Resistor tunggal terdekat adalah **240 Ω**, yaitu 4% di bawah target. Dua resistor standar dapat menghasilkan 250 Ω baik secara seri maupun paralel.

- **Seri** — Hubungkan 120 Ω dan 130 Ω secara berurutan. Jumlah resistansinya adalah 250 Ω.
- **Paralel** — Hubungkan 300 Ω dan 1.5 kΩ pada dua titik yang sama. Kalikan kedua resistansi lalu bagi dengan jumlahnya. Dalam ohm, `300 × 1500 ÷ (300 + 1500) = 250`.

Kalkulator mencari selisih absolut terkecil untuk setiap susunan. Anda dapat menggunakan dua resistor dengan nilai yang sama. Jika beberapa pasangan menghasilkan selisih yang sama, pasangan dengan perbedaan nilai resistor yang lebih kecil diprioritaskan. Untuk memeriksa arus dan penurunan tegangan, coba [Lab Rangkaian DC](/id/tools/dc-circuit-lab/).

## Seri resistor mana yang harus dipilih?

Pilih seri yang sesuai dengan komponen Anda. E6, E12, E24, dan E96 masing-masing memiliki 6, 12, 24, dan 96 nilai standar pada setiap rentang sepuluh kali lipat. Misalnya, E12 mencakup 4.7 Ω, 47 Ω, dan 470 Ω. Pencarian menggunakan nilai nominal standar dari 1 Ω hingga 10 MΩ. Untuk mengenali komponen, baca [gelang warna resistor](/id/tools/resistor-color-code-calculator/) atau [kode resistor SMD](/id/tools/smd-resistor-code-calculator/).

## Apa arti persentase kesalahan?

Kurangi resistansi ekuivalen dengan target, bagi dengan target, lalu kalikan 100. Kesalahan negatif berarti hasil terlalu rendah; kesalahan positif berarti terlalu tinggi.

Kesalahan 0% berarti nilai nominalnya tepat sama. Resistansi sebenarnya bervariasi menurut toleransi produksi dan suhu. Periksa toleransi yang diperlukan dan daya yang didisipasikan setiap resistor sebelum memilih komponen.
