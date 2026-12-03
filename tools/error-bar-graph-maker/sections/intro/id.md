## Buat grafik dengan batang galat dari data pengukuran

Tempel tabel dari spreadsheet atau buka file CSV atau TSV untuk memplot hasil pengukuran dengan batang galat (_error bar_). Gunakan pengukuran berulang untuk menghitung rata-rata dan sebaran setiap kelompok. Anda juga dapat memasukkan nilai tengah dan besaran galat yang sudah dihitung. Setiap titik menunjukkan nilai tengah yang diukur atau dihitung. Garis dengan penanda di kedua ujungnya menunjukkan interval galat.

## Siapkan format data

### Pengukuran berulang

Pilih **Pengukuran berulang** dan gunakan dua kolom. Kolom pertama berisi nama kelompok atau angka untuk nilai X. Kolom kedua berisi satu hasil pengukuran. Untuk memplot tiga hasil pengukuran kelompok A, masukkan judul kolom seperti `Group,Measurement`, lalu masukkan `A,8`, `A,10`, dan `A,12` pada baris terpisah. Ketiga hasil itu memiliki rata-rata 10 dan simpangan baku sampel 2.

### Nilai dengan galat yang sudah dihitung

Pilih **Nilai dan galat** jika nilai tengah dan besaran galat sudah diketahui. Baris `A,10,2` memplot titik di 10 dengan ujung batang di 8 dan 12. Dengan empat kolom, baris `A,10,1,3` menghasilkan ujung batang di 9 dan 13. Masukkan jarak dari nilai tengah ke ujung batang dalam satuan yang sama dengan hasil pengukuran. Centang **Baris pertama berisi nama kolom** agar baris itu dilewati saat data dibaca.

## Pilih arti batang galat

Untuk pengukuran berulang, **Simpangan baku sampel (SD)** menunjukkan seberapa jauh hasil pengukuran tersebar di sekitar rata-ratanya. **Galat baku rata-rata (SEM)** memperkirakan ketelitian rata-rata dari pengukuran yang saling bebas. Untuk menghitung SEM, alat membagi simpangan baku sampel dengan akar kuadrat jumlah pengukuran. Jika suatu kelompok hanya memiliki satu pengukuran, titiknya ditampilkan tanpa batang galat.

Jika Anda memasukkan galat sendiri, gunakan **Label batang galat** untuk menunjukkan apa yang diwakili oleh besaran tersebut, misalnya SD atau interval kepercayaan 95%. Jelaskan jenis galat dan ukuran sampel dalam laporan agar pembaca dapat menafsirkan interval.

## Atur label dan skala sumbu, lalu ekspor grafik

Gunakan **Kategori** untuk kelompok seperti kontrol atau perlakuan. Pilih **Nilai numerik** untuk menempatkan waktu, dosis, atau angka lain sesuai selisih nilainya pada sumbu X. Atur label dan satuan kedua sumbu sebelum mengekspor. Misalnya, masukkan Waktu dan min pada sumbu X agar labelnya tampil sebagai Waktu (min).

Pilih **Unduh PNG** untuk menyisipkan grafik ke laporan atau presentasi, atau **Unduh SVG** agar penanda titik, sumbu, dan teks tetap dapat diedit. Impor, perhitungan, dan ekspor berjalan di browser Anda.
