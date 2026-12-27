## Membuka penyata MT940 dalam Excel

Pilih penyata bank SWIFT MT940 teks biasa, lazimnya disimpan sebagai `.sta`, `.mt940` atau `.txt`. Semak pratonton dan muat turun CSV. Penukaran berjalan dalam pelayar. Gunakan UTF-8 jika tersedia. Jika pengekodan lain dikesan, alat mencuba Windows-1252. Semak nama dan aksen dengan asal.

Dalam Excel, import CSV sebagai UTF-8 dengan pembatas koma. Tetapkan akaun, tarikh dan rujukan sebagai **Teks** untuk mengekalkan sifar di hadapan. Amaun menggunakan titik perpuluhan. Tapis mengikut akaun dan mata wang sebelum menjumlahkannya.

## Cara membaca transaksi

Setiap entri `:61:` menghasilkan satu baris. Dari sudut pemegang akaun, debit `D12,50` menjadi **-12.50** dan kredit `C25,00` menjadi **25.00**. Pembalikan debit (`RD`) positif dan pembalikan kredit (`RC`) negatif. Baki awal dan akhir tidak disertakan.

- `:25:` mengenal pasti akaun. Baki awal membekalkan mata wang penyata.
- Tarikh nilai kekal dalam format **YYMMDD**. Tarikh catatan pilihan kekal **MMDD**. Fail tidak menyatakan abad.
- CSV mengekalkan kod transaksi, rujukan dan butiran `:86:` jika ada. Kod khusus bank kekal sebagai teks. Apostrof di hadapan boleh melindungi teks yang menyerupai formula hamparan.

## Fail apakah yang disokong?

Gunakan penyata lengkap dengan baki awal `:60F:` atau `:60M:` dan baki akhir `:62F:` atau `:62M:`. Hadnya ialah 8 MiB dan 50,000 transaksi. Penukar ini tidak menyesuaikan baki atau memproses laporan intrahari MT942. Simpan penyata asal untuk pengesahan.

Untuk penyata ISO 20022 XML gunakan [CAMT.053 kepada CSV](/ms/tools/camt-to-csv-converter/). Untuk membuat buku kerja, gunakan [CSV kepada XLSX](/ms/tools/csv-to-xlsx-converter/).
