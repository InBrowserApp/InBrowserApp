## Cara membuat bagan struktur organisasi dari Excel atau Google Sheets

Siapkan tiga kolom secara berurutan, yaitu **nama**, **nama atasan**, dan **jabatan**. Kolom jabatan boleh dikosongkan. Salin sel tanpa judul kolom, lalu tempel untuk menggantikan data contoh. Bagan akan diperbarui di browser Anda. Anda juga bisa mengetik data per baris dengan pemisah koma. Semua nama diproses secara lokal di browser.

Misalnya, awali dengan `Alex,,Direktur`. Kolom tengah yang kosong menempatkan Alex di puncak bagan. Tambahkan `Sam,Alex,Kepala Penjualan` di baris baru, lalu `Kim,Sam,Manajer Akun` di baris berikutnya. Kim melapor kepada Sam dan Sam melapor kepada Alex. Jika nilai dalam kolom CSV mengandung koma, apit nilai tersebut dengan tanda kutip ganda seperti pada `"Lee, Sam",Alex,Penjualan`.

## Menghubungkan setiap anggota tim dengan atasannya

Setiap atasan harus memiliki baris tersendiri. Nama di kolom atasan harus sama persis dengan nama di baris tersebut, termasuk huruf besar dan kecilnya. Anda boleh mencantumkan atasan setelah anggota timnya. Anggota tim dengan atasan yang sama akan tampil sesuai urutan data yang Anda masukkan.

Jika dua orang memiliki nama yang sama, tambahkan nama belakang atau ID karyawan untuk membedakannya. Gunakan penulisan yang sama setiap kali orang tersebut dicantumkan sebagai atasan. Kosongkan nama atasan untuk satu orang saja di puncak bagan. Hubungan pelaporan tidak boleh membentuk siklus dan setiap orang hanya boleh memiliki satu atasan langsung.

## Memilih PNG atau SVG

Gunakan PNG untuk slide atau pesan. SVG tetap tajam saat diperbesar dan cocok untuk mencetak bagan yang lebar. Pilih **Ukuran asli** untuk memeriksa teks berukuran kecil. Kedua format memuat seluruh bagan, termasuk cabang yang tidak terlihat di pratinjau.

Gunakan [Editor CSV](/id/tools/csv-editor/) untuk menyiapkan daftar anggota tim. Jika satu orang perlu dihubungkan dengan beberapa atasan, gunakan [Pratinjau Mermaid](/id/tools/mermaid-previewer/).
