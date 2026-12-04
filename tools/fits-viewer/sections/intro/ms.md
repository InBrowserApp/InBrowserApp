## Buka imej FITS

Pilih **Buka fail FITS** atau lepaskan fail `.fits`, `.fit` atau `.fts` pada pemapar. FITS ialah format piawai untuk menyimpan cerapan astronomi. Satu fail boleh mengandungi beberapa unit pengepala/data (HDU), seperti imej sains, imej ketidakpastian atau jadual. Pilih **Cuba contoh** untuk membuka cerapan daripada Teleskop Angkasa Hubble. Fail anda kekal dalam pelayar. [Contoh Hubble NICMOS daripada NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Laraskan julat skala kelabu

**Julat automatik** menganggarkan titik hitam dan putih daripada persentil ke-1 dan ke-99 piksel yang dipaparkan. Untuk julat yang lebih luas, pilih **Julat penuh**. Masukkan **Titik hitam** dan **Titik putih** sendiri untuk menyerlahkan butiran dalam julat yang lebih sempit. Nilai ini menggunakan skala piksel yang ditentukan oleh `BSCALE` dan `BZERO`, jika ada. **Linear** memberikan perubahan kecerahan yang sama bagi perubahan nilai piksel yang sama. **Asinh** memberikan lebih banyak ruang kepada struktur yang malap sambil memampatkan nilai yang lebih terang.

## Periksa pengepala FITS atau kubus imej

Pilih **HDU** untuk bertukar antara data utama dengan sambungan. Buka **Pengepala FITS** untuk mencari butiran cerapan dan metadata seperti `OBJECT`, `EXPTIME`, `BUNIT` atau kata kunci WCS. Gunakan **Satah imej** untuk menelusuri kubus tiga dimensi. Pratonton menyokong data imej FITS dua dan tiga dimensi yang tidak dimampatkan. Imej besar disampel supaya muat dalam pratonton. HDU jadual dan HDU yang dimampatkan mengikut jubin boleh diperiksa melalui pengepalanya. [Piawaian format FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
