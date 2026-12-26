## Cara menguji hubungan antara dua variabel kategorik

Gunakan satu baris untuk setiap kelompok dan satu kolom untuk setiap kemungkinan jawaban. Masukkan frekuensi observasi yang independen. Setiap orang atau item hanya boleh muncul dalam satu sel. Jangan sertakan persentase, judul, atau total. Anda dapat menempelkan sel langsung dari spreadsheet.

Misalkan dua toko masing-masing mensurvei 60 pelanggan yang berbeda tentang pilihan pengiriman. Kolom secara berurutan mewakili ambil sendiri, pengiriman standar, dan pengiriman ekspres.

```text
30  20  10
10  20  30
```

## Cara menghitung frekuensi harapan dan χ²

Jika toko dan pilihan independen, setiap frekuensi harapan sama dengan total baris dikali total kolom dibagi ukuran sampel. Di sini frekuensi harapan setiap sel adalah 60 × 40 ÷ 120 = **20**. Urutan tabel harapan sama dengan input.

Untuk setiap sel, bagi kuadrat selisih frekuensi observasi dan harapan dengan frekuensi harapan. Sel pertama menyumbang (30 − 20)² ÷ 20 = 5. Jumlah keenam kontribusi menghasilkan **χ² = 20**. Derajat kebebasan adalah (jumlah baris − 1) × (jumlah kolom − 1), yaitu **2**.

## Apa arti nilai p?

Dengan asumsi independensi, probabilitas perkiraan mendapatkan statistik setidaknya sebesar ini adalah **0.0000454**. Ini merupakan bukti adanya hubungan, tetapi tidak membuktikan sebab akibat. V Cramér menggambarkan kekuatan hubungan pada skala 0 hingga 1. Dalam contoh ini nilainya sekitar **0.408**.

Kalkulator menggunakan uji Pearson tanpa koreksi kontinuitas Yates sehingga hasil tabel 2 × 2 dapat berbeda dari perangkat lunak yang menerapkan koreksi tersebut. Frekuensi harapan kecil mengurangi keandalan pendekatan. Pertimbangkan uji eksak Fisher untuk tabel 2 × 2 yang jarang. Untuk membandingkan rata-rata dua kelompok alih-alih frekuensi, gunakan [uji t dua sampel](../two-sample-t-test-calculator/).
