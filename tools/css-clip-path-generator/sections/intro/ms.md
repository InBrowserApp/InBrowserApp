## Cara mencipta laluan pemotongan CSS

Pilih bentuk awal dan seret titik bernombornya. Pilih titik untuk melaraskan koordinat X dan Y dengan peluncur, atau fokuskan titik dan tekan kekunci anak panah untuk menggerakkannya satu mata peratusan. Pilih bentuk awal yang sama sekali lagi untuk menetapkan semula.

**Tambah titik** menyisipkan titik baharu di tengah ke titik seterusnya, termasuk pada sisi penutup dari titik terakhir ke titik pertama. Gerakkannya untuk membuat takuk atau bucu baharu. **Buang titik** memadam titik dipilih sehingga tiga tinggal. Gunakan pemilih titik untuk mencapai titik yang bertindih.

## Cara koordinat poligon berfungsi

Salin deklarasi ke dalam peraturan CSS untuk imej, sepanduk atau elemen lain. Contohnya, segi tiga ini mempunyai puncak di tengah tepi atas dan tapak di sepanjang tepi bawah:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Setiap pasangan memberikan jarak mendatar dari kiri dan menegak dari atas. Pelayar menyambungkan titik mengikut susunan dan menutup poligon. Jika sisi bersilang, kembalikan titik kepada susunan garis luar. Peratusan berubah mengikut lebar dan tinggi elemen, jadi pratonton segi empat sama meregang pada sepanduk lebar.

Pemotongan menyembunyikan kawasan di luar poligon, termasuk teks di situ. Kotak segi empat tepat asal masih mengambil ruang dalam susun atur. Untuk bucu bulat, cuba [Penjana Jejari Sempadan CSS](/ms/tools/css-border-radius-generator/). Untuk mengisi bentuk dengan gabungan warna, gunakan [Penjana Gradien CSS](/ms/tools/css-gradient-generator/).
