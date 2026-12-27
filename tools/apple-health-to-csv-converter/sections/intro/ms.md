## Cara mengeksport data Apple Health kepada CSV

1. Pada iPhone, buka Kesihatan, ketik gambar profil atau inisial dan pilih “Eksport Semua Data Kesihatan”. Simpan fail ZIP.
2. Ekstrak arkib dan buka `export.xml` daripada folder Apple Health. Ketepikan `export_cda.xml` dan fail laluan.
3. Pratonton rekod, pilih semua jenis atau satu jenis seperti `StepCount` atau `HeartRate`, kemudian muat turun CSV. Untuk sejarah besar, biarkan tab terbuka semasa pelayar membaca fail.

## Apakah kandungan setiap baris?

Setiap `Record` peringkat teratas menjadi satu baris dengan jenis HealthKit penuh, nilai, unit, tarikh mula dan tamat, tarikh ciptaan serta nama dan versi sumber jika tersedia. Cap masa asal mengekalkan ofset zon waktu. Contohnya, rekod `HKQuantityTypeIdentifierStepCount` dengan nilai `240` dan unit `count` mewakili 240 langkah dalam selang yang direkodkan. Nilai kategori seperti peringkat tidur boleh berupa teks tanpa unit.

CSV mengumpulkan baris mengikut jenis dan mengekalkan urutan asal dalam setiap jenis. Ia tidak merangkumi metadata bersarang, ringkasan senaman, gelang aktiviti, laluan, dokumen klinikal atau profil peribadi. Pastikan fail yang dimuat turun kekal peribadi.

## Mengapa jumlah langkah boleh berbeza daripada app Kesihatan?

iPhone dan Apple Watch boleh merekodkan perjalanan berjalan kaki yang sama. Penukar mengekalkan kedua-dua sampel tanpa menyelesaikan pertindihan atau mengutamakan sumber. Tapis mengikut sumber dan semak selang sebelum menjumlahkan nilai.

CSV UTF-8 menggunakan koma dan melindungi sel yang menyerupai formula hamparan dengan apostrof di hadapan. Import lajur tarikh sebagai teks untuk mengekalkan ofset asal. Gunakan [Editor CSV](/ms/tools/csv-editor/) untuk ekstrak kecil atau [tukar CSV kepada Excel](/ms/tools/csv-to-xlsx-converter/) untuk buku kerja.
