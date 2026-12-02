## Konversi gambar DWG ke SVG

Pilih **Buka file DWG** atau seret gambar `.dwg` ke konverter. Pilih **Coba contoh** untuk membuka gambar braket dengan profil, lubang bor, garis sumbu, dan label. Lihat pratinjau gambar, lalu pilih **Unduh SVG** untuk menyimpan file vektor yang bisa digunakan di halaman web, dokumen, atau editor vektor. Gambar sumber diproses di perangkat Anda.

## Pilih lapisan yang ingin dipertahankan

Gunakan **Lapisan** untuk menyertakan bagian yang diperlukan saja. Misalnya, pertahankan profil dan lubang untuk ilustrasi, atau sertakan garis sumbu dan label untuk menghasilkan gambar beranotasi. Setiap lapisan yang dipilih disimpan dalam grup vektor SVG dengan namanya sendiri.

## Pertahankan skala gambar

Jika DWG menetapkan satuan panjang seperti milimeter atau inci, SVG menyimpan ukuran fisik dalam milimeter. Jika file tidak menetapkan satuan, viewBox SVG menggunakan koordinat gambar. Pratinjau menyesuaikan gambar dengan layar, sedangkan file SVG menyisakan sedikit margin di sekeliling geometri yang dipilih.

## Bagian DWG mana yang dapat diekspor?

Konverter membaca geometri 2D yang umum di ruang model (Model Space), seperti garis, garis bersambung (polyline), busur, lingkaran, blok, dan teks yang didukung. Teks yang didukung diubah menjadi kontur vektor dengan fon yang tersedia sehingga tampilannya bisa berbeda dari aslinya. Jika gambar berada di lembar tata letak pada ruang kertas (Paper Space), ekspor atau pindahkan geometri yang dibutuhkan ke ruang model di aplikasi CAD terlebih dahulu. Sertakan gambar yang dirujuk dari luar ke dalam file DWG sebelum mengonversi. Jika DWG hanya berisi objek solid 3D, ekspor gambar 2D terlebih dahulu.
