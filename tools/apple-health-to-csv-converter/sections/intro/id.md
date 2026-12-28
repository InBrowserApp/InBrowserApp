## Cara mengekspor data Apple Health ke CSV

1. Di iPhone, buka Kesehatan, ketuk foto profil atau inisial dan pilih “Ekspor Semua Data Kesehatan”. Simpan file ZIP.
2. Ekstrak arsip dan buka `export.xml` dari folder Apple Health. Abaikan `export_cda.xml` dan file rute.
3. Pratinjau catatan, pilih semua jenis atau satu jenis seperti `StepCount` atau `HeartRate`, lalu unduh CSV. Untuk riwayat besar, biarkan tab tetap terbuka saat browser membaca file.

## Apa isi setiap baris?

Setiap `Record` tingkat teratas menjadi satu baris dengan jenis HealthKit lengkap, nilai, satuan, tanggal mulai dan akhir, tanggal pembuatan, serta nama dan versi sumber jika tersedia. Cap waktu asli mempertahankan offset zona waktu. Misalnya, catatan `HKQuantityTypeIdentifierStepCount` dengan nilai `240` dan satuan `count` menunjukkan 240 langkah selama interval yang dicatat. Nilai kategori seperti tahap tidur dapat berupa teks tanpa satuan.

CSV mengelompokkan baris berdasarkan jenis dan mempertahankan urutan asli dalam setiap jenis. Metadata bersarang, ringkasan latihan, cincin aktivitas, rute, dokumen klinis, dan profil pribadi tidak disertakan. Jaga kerahasiaan file unduhan.

## Mengapa total langkah dapat berbeda dari app Kesehatan?

iPhone dan Apple Watch dapat merekam jalan kaki yang sama. Konverter menyimpan kedua sampel tanpa menyelesaikan tumpang tindih atau memprioritaskan sumber. Filter berdasarkan sumber dan periksa interval sebelum menjumlahkan nilai.

CSV UTF-8 menggunakan koma dan melindungi sel yang menyerupai rumus spreadsheet dengan apostrof di depan. Impor kolom tanggal sebagai teks untuk mempertahankan offset asli. Gunakan [Editor CSV](/id/tools/csv-editor/) untuk ekstrak kecil atau [konversi CSV ke Excel](/id/tools/csv-to-xlsx-converter/) untuk buku kerja.
