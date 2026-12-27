## Membuka rekening koran MT940 di Excel

Pilih rekening koran SWIFT MT940 teks biasa, biasanya disimpan sebagai `.sta`, `.mt940`, atau `.txt`. Periksa pratinjau dan unduh CSV. Konversi berjalan di browser. Gunakan UTF-8 jika tersedia. Jika mendeteksi pengodean lain, alat mencoba Windows-1252. Periksa nama dan aksen terhadap aslinya.

Di Excel, impor CSV sebagai UTF-8 dengan pemisah koma. Atur rekening, tanggal, dan referensi sebagai **Teks** untuk mempertahankan nol di depan. Jumlah menggunakan titik desimal. Filter berdasarkan rekening dan mata uang sebelum menjumlahkannya.

## Cara membaca transaksi

Setiap entri `:61:` menghasilkan satu baris. Dari sudut pandang pemilik rekening, debit `D12,50` menjadi **-12.50** dan kredit `C25,00` menjadi **25.00**. Pembalikan debit (`RD`) positif dan pembalikan kredit (`RC`) negatif. Saldo awal dan akhir tidak disertakan.

- `:25:` mengidentifikasi rekening. Saldo awal menyediakan mata uang rekening koran.
- Tanggal valuta tetap dalam format **YYMMDD**. Tanggal pencatatan opsional tetap **MMDD**. File tidak menentukan abad.
- CSV mempertahankan kode transaksi, referensi, dan rincian `:86:` jika ada. Kode khusus bank tetap berupa teks. Apostrof di depan dapat melindungi teks yang menyerupai rumus spreadsheet.

## File apa yang didukung?

Gunakan rekening koran lengkap dengan saldo awal `:60F:` atau `:60M:` dan saldo akhir `:62F:` atau `:62M:`. Batasnya 8 MiB dan 50.000 transaksi. Konverter ini tidak merekonsiliasi saldo atau memproses laporan intrahari MT942. Simpan rekening koran asli untuk verifikasi.

Untuk rekening koran ISO 20022 XML gunakan [CAMT.053 ke CSV](/id/tools/camt-to-csv-converter/). Untuk membuat buku kerja, gunakan [CSV ke XLSX](/id/tools/csv-to-xlsx-converter/).
