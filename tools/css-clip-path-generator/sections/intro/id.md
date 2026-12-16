## Cara membuat jalur kliping CSS

Pilih bentuk awal dan seret titik bernomornya. Pilih titik untuk mengatur koordinat X dan Y dengan penggeser, atau fokuskan titik dan tekan tombol panah untuk menggesernya satu poin persentase. Pilih bentuk awal yang sama lagi untuk meresetnya.

**Tambah titik** menyisipkan titik baru di tengah menuju titik berikutnya, termasuk pada sisi penutup dari titik terakhir ke titik pertama. Geser untuk membuat lekukan atau sudut baru. **Hapus titik** menghapus titik terpilih hingga tersisa tiga. Gunakan pemilih titik untuk menjangkau titik yang bertumpuk.

## Cara kerja koordinat poligon

Salin deklarasi ke aturan CSS untuk gambar, banner, atau elemen lain. Misalnya, segitiga ini memiliki ujung di tengah tepi atas dan alas di sepanjang tepi bawah:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Setiap pasangan memberikan jarak horizontal dari kiri dan vertikal dari atas. Browser menghubungkan titik sesuai urutan dan menutup poligon. Jika sisi bersilangan, kembalikan titik ke urutan garis luar. Persentase mengikuti lebar dan tinggi elemen, sehingga pratinjau persegi meregang pada banner lebar.

Kliping menyembunyikan area di luar poligon, termasuk teks di sana. Kotak persegi panjang asli tetap memakan ruang dalam tata letak. Untuk sudut membulat, coba [Generator Border Radius CSS](/id/tools/css-border-radius-generator/). Untuk mengisi bentuk dengan perpaduan warna, gunakan [Generator Gradien CSS](/id/tools/css-gradient-generator/).
