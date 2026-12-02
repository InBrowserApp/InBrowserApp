## Membuat tabel kebenaran dan peta Karnaugh

Pilih dua, tiga, atau empat variabel. Pilih suatu keluaran di tabel kebenaran atau peta Karnaugh untuk menggilir nilainya antara `0`, `1`, dan `X`. Perubahan langsung terlihat di kedua tampilan. Angka kecil di peta adalah indeks baris di tabel kebenaran. Misalnya, sel `5` di peta empat variabel mewakili `A B C D = 0 1 0 1`.

Pilih **SOP** atau **POS** untuk melihat ekspresi Boolean minimal. Pilih sebuah kelompok untuk menyorot selnya, lalu pilih **Salin ekspresi** untuk menyalin hasilnya. Tombol **Kosongkan** mengatur semua keluaran dalam tabel aktif ke `0`. Nilai pada setiap tabel tetap tersimpan saat Anda mengganti jumlah variabel. Gunakan **Urungkan** untuk mengembalikan tabel sebelumnya setelah mengubah nilai, mengosongkan tabel, atau memuat contoh.

## Mencoba kelompok sel di tepi yang berseberangan

Pada contoh awal dengan empat variabel, sel bernilai `1` adalah `0, 2, 5, 7, 8, 10, 13, 15`. Judul baris dan kolom mengikuti urutan kode Gray `00, 01, 11, 10`, sehingga sel yang bertetangga hanya berbeda pada satu bit masukan. Tepi kiri bertetangga dengan tepi kanan, begitu pula tepi atas dengan tepi bawah.

Keempat sudut memiliki nilai `B = 0` dan `D = 0` yang sama, sehingga menghasilkan suku `B'D'`. Sel `5, 7, 13, 15` memiliki nilai `B = 1` dan `D = 1` yang sama, sehingga menghasilkan `BD`. Keduanya membentuk ekspresi sederhana `B'D' + BD`, yang bernilai benar setiap kali nilai `B` dan `D` sama.

## Apa itu SOP, POS, dan sel bernilai bebas?

**Jumlah hasil kali (SOP)** mengelompokkan sel bernilai `1`. Setiap kelompok menghasilkan suku AND, lalu OR menggabungkan suku-sukunya. **Hasil kali jumlah (POS)** mengelompokkan sel bernilai `0`. Setiap kelompok menghasilkan suku OR, lalu AND menggabungkan suku-sukunya. Apostrof menandai negasi, sehingga `B'` berarti NOT B.

Atur keluaran ke `X` jika kedua nilai keluaran bisa diterima untuk kombinasi masukan itu. Sel bernilai bebas (don't care) dapat masuk ke sebuah kelompok jika hal itu mengurangi jumlah suku atau kemunculan variabel. Kalkulator meminimalkan jumlah suku terlebih dahulu, lalu jumlah kemunculan variabel. Beberapa ekspresi berbeda bisa sama-sama minimal.
