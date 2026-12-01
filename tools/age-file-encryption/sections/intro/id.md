## Enkripsi berkas dalam format age

Buka **Enkripsi** dan pilih berkas. Pilih **Frasa sandi** untuk melindunginya dengan frasa sandi yang dapat Anda ingat, atau gunakan **Kunci publik penerima** untuk mengenkripsinya bagi pemilik kunci age. Masukkan satu penerima per baris atau pilih berkas penerima. Setiap penerima dalam daftar dapat mendekripsi berkas `.age` yang dihasilkan dengan kunci rahasia masing-masing. Setelah enkripsi, pilih **Unduh berkas**.

## Dekripsi berkas age di peramban

Buka **Dekripsi** dan pilih berkas age biner atau ASCII-armored. Masukkan frasa sandi asli, atau pilih **Kunci rahasia** dan masukkan kunci atau pilih berkas identitasnya. Peramban memeriksa berkas terenkripsi sebelum menyediakan hasil. Nama berkas hasil dekripsi disarankan berdasarkan nama berkas yang dipilih, karena age menyimpan isi berkas.

## Gunakan berkas yang sama dengan baris perintah age

Alat mendukung kunci publik age asli `age1` dan hibrida `age1pq1` beserta kunci rahasia yang sesuai. Misalnya, `age -p -o report.pdf.age report.pdf` membuat berkas terenkripsi dengan frasa sandi, dan `age -d -i key.txt -o report.pdf report.pdf.age` membuka berkas yang dienkripsi untuk penerima. Berkas dengan faktor kerja frasa sandi di atas 18 memerlukan CLI age. Peramban memproses berkas dan kredensial secara lokal.
