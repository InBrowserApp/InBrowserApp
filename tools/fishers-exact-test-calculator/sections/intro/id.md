## Kapan menggunakan uji eksak Fisher

Gunakan uji ini untuk membandingkan dua kelompok independen ketika setiap pengamatan memiliki satu dari dua hasil. Uji ini cocok untuk frekuensi kecil, termasuk sel bernilai nol, saat [pendekatan chi-kuadrat](../chi-square-test-calculator/) mungkin tidak andal. Hitung setiap pengamatan sekali. Jawaban berpasangan dari orang yang sama sebelum dan sesudah perubahan memerlukan metode berpasangan seperti uji McNemar.

## Cara memasukkan tabel kontingensi 2×2

Misalkan 1 dari 10 pelanggan di grup A memperpanjang langganan, dibandingkan 11 dari 14 di grup B. Masukkan jumlah yang memperpanjang di bawah **Ya** dan yang tidak di bawah **Tidak**. Tempel dua baris ini ke sel mana pun atau muat contoh.

```text
1   9
11  3
```

Rasio odds sampel adalah `(1 × 3) / (9 × 11)`, sekitar **0,0303**. Ini membandingkan odds, bukan persentase yang memperpanjang. Pembilang nol menghasilkan 0 dan penyebut nol menghasilkan ∞. Tidak ada koreksi yang ditambahkan. Perangkat lunak yang melaporkan estimasi rasio odds kondisional dapat menghasilkan angka berbeda.

## Cara menafsirkan nilai p

Dengan total baris dan kolom tetap, jumlah perpanjangan di A mengikuti distribusi hipergeometrik di bawah asumsi independensi. Nilai p dua sisi menjumlahkan probabilitas semua tabel yang probabilitasnya sama dengan atau lebih kecil daripada tabel teramati. Di sini **p ≈ 0,00275946**. Ini merupakan bukti adanya hubungan, tetapi tidak menunjukkan penyebab perbedaannya.

Gunakan uji satu sisi hanya jika arahnya dipilih sebelum melihat data. Untuk odds A yang lebih rendah, hitung tabel dengan paling banyak satu perpanjangan di A. Untuk odds lebih tinggi, hitung tabel dengan setidaknya satu. Kedua sisi mencakup tabel teramati. Untuk eksperimen lebih besar yang bertujuan mengukur peningkatan konversi, coba [kalkulator uji A/B](../ab-test-significance-calculator/).
