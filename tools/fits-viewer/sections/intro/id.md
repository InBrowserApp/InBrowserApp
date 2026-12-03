## Buka citra FITS

Pilih **Buka berkas FITS** atau lepas berkas `.fits`, `.fit`, atau `.fts` ke penampil. FITS adalah format standar untuk menyimpan pengamatan astronomi. Satu berkas dapat berisi beberapa unit header/data (HDU), seperti citra sains, citra ketidakpastian, atau tabel. Pilih **Coba contoh** untuk membuka pengamatan dari Teleskop Luar Angkasa Hubble. Berkas Anda tetap berada di browser. [Contoh Hubble NICMOS dari NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Atur rentang skala abu-abu

**Rentang otomatis** memperkirakan titik hitam dan putih dari persentil ke-1 dan ke-99 piksel yang ditampilkan. Untuk rentang yang lebih lebar, pilih **Rentang penuh**. Masukkan **Titik hitam** dan **Titik putih** sendiri untuk menonjolkan detail dalam rentang yang lebih sempit. Nilai ini menggunakan skala piksel yang ditentukan oleh `BSCALE` dan `BZERO`, jika tersedia. **Linear** memberikan perubahan kecerahan yang sama untuk perubahan nilai piksel yang sama. **Asinh** memberi lebih banyak ruang pada struktur redup sekaligus memampatkan nilai yang lebih terang.

## Periksa header FITS atau kubus citra

Pilih **HDU** untuk beralih antara data utama dan ekstensi. Buka **Header FITS** untuk mencari detail pengamatan dan metadata seperti `OBJECT`, `EXPTIME`, `BUNIT`, atau kata kunci WCS. Gunakan **Bidang citra** untuk menelusuri kubus tiga dimensi. Pratinjau mendukung data citra FITS dua dan tiga dimensi tanpa kompresi. Citra besar disampel agar muat dalam pratinjau. HDU tabel dan HDU yang dikompresi per ubin dapat diperiksa melalui header-nya. [Standar format FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
