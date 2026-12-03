## Cara mengekstrak data dari gambar grafik

Gunakan Digitalisasi Grafik jika artikel ilmiah memuat grafik X–Y tetapi data aslinya tidak tersedia. Alat ini memperkirakan nilai X dan Y dari titik yang Anda pilih pada grafik garis atau diagram pencar. Gunakan hasilnya untuk membuat ulang grafik, membandingkan hasil, atau memeriksa model.

1. Buka tangkapan layar atau gambar yang memuat satu grafik dengan label sumbu yang terbaca. Jika grafik berasal dari PDF, ambil tangkapan layar yang mencakup kedua sumbu.
2. Pilih skala linear atau logaritmik untuk setiap sumbu. Tandai X1 dan X2 pada sumbu horizontal serta Y1 dan Y2 pada sumbu vertikal, lalu masukkan angka yang tercetak di setiap tanda skala. Pilih tanda yang berjauhan untuk meningkatkan akurasi.
3. Pilih **Mulai pilih titik**. Klik bagian tengah titik pada diagram pencar atau pilih posisi di sepanjang garis sesuai interval yang Anda perlukan. Perbesar area yang padat dan hapus titik yang salah pilih dari tabel.
4. Pilih **Unduh CSV**. File berisi kolom `x` dan `y` sesuai urutan pemilihan titik. Catat satuan sumbu dan gambar sumber jika Anda menggunakan kembali datanya.

## Cara mengenali sumbu logaritmik

Jarak yang sama antara nilai 0, 10, 20, dan 30 menandakan skala linear. Jarak yang sama antara 1, 10, 100, dan 1000 menandakan skala logaritmik. Saat mengkalibrasi, masukkan nilai yang tercetak pada sumbu, misalnya 100. Titik di tengah antara 10 dan 100 pada sumbu logaritmik bernilai sekitar 31,6. Anda dapat memadukan skala, misalnya dengan sumbu X linear dan sumbu Y logaritmik.

## Apa yang memengaruhi akurasi titik hasil digitalisasi?

Gunakan gambar yang tajam dan letakkan penanda kalibrasi tepat di tengah tanda skala yang berjauhan. Setelah kalibrasi, pilih perpotongan garis kisi yang nilainya diketahui untuk memeriksa hasilnya. Hapus titik itu sebelum mengekspor data. Jika garis atau penanda saling tumpang tindih, ekspor setiap seri data ke file CSV terpisah. Hasilnya adalah perkiraan dari apa yang tampak pada gambar. Resolusi gambar, ketebalan garis, dan posisi klik menentukan seberapa dekat perkiraan itu dengan pengukuran aslinya.
