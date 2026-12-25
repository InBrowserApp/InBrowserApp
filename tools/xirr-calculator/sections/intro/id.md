## Menghitung XIRR berdasarkan tanggal investasi

XIRR mengukur imbal hasil yang disetahunkan dengan mempertimbangkan jumlah dan waktu setiap arus kas. Dana yang ditambahkan pada Juli memiliki waktu lebih singkat untuk menghasilkan keuntungan daripada dana yang ditanamkan pada Januari.

Tempel dua kolom dari spreadsheet tanpa judul kolom. Letakkan tanggal terlebih dahulu, lalu nominal dalam satu mata uang. Masukkan pembelian dan biaya sebagai angka negatif serta penarikan dan pembagian hasil sebagai angka positif. Jika investasi masih Anda miliki, tambahkan nilai pasarnya sebagai angka positif pada tanggal penilaian. Abaikan dividen yang langsung diinvestasikan kembali tanpa keluar dari rekening.

## Contoh dengan tambahan investasi

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Total investasi Anda 1.500 dan nilai akhirnya 1.650. Keuntungan 150 setara dengan 10% dari dana yang diinvestasikan. XIRR sekitar **12,0487%** karena dana kedua hanya diinvestasikan selama 184 hari. Untuk memeriksanya di Excel atau Google Spreadsheet, isi A1:A3 dengan tanggal dan B1:B3 dengan nominal, lalu gunakan `=XIRR(B1:B3;A1:A3)`. Jika pengaturan wilayah Anda menggunakan koma sebagai pemisah argumen, ganti titik koma dengan koma.

## Pengaruh tanggal terhadap hasil

XIRR mencari tingkat imbal hasil tahunan `r` yang membuat jumlah `amount / (1 + r)^(days / 365)` untuk semua transaksi sama dengan nol. Nilai amount adalah nominal beserta tandanya, sedangkan days dihitung sejak arus kas pertama. Tanggal 29 Februari ikut dihitung, tetapi pembaginya tetap 365. Masa investasi yang sangat singkat bisa menghasilkan imbal hasil tahunan yang sangat tinggi.

Baris diurutkan berdasarkan tanggal. Total dihitung dari setiap transaksi, sedangkan tingkat imbal hasil dan jumlah hari menggunakan arus kas bersih harian yang tidak nol. Kalkulator ini menerima investasi bersih yang diikuti penerimaan bersih. Jika tandanya berganti berulang kali, hasilnya bisa lebih dari satu atau tidak ada solusi.

Untuk arus kas dengan jarak waktu yang sama, gunakan [Kalkulator IRR](/tools/irr-calculator/). Jika hanya mengetahui nilai awal dan akhir, coba [Kalkulator CAGR](/tools/cagr-calculator/). Semua perhitungan berlangsung di browser Anda.
