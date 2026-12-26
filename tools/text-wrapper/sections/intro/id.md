## Menyisipkan pemisah baris sesuai batas karakter

Tempel teks biasa dan tentukan jumlah karakter per baris. **Pemisah baris permanen** tetap ada saat teks disalin atau diunduh sebagai berkas UTF-8. Di layar sempit, pratinjau bisa digulir ke samping sehingga setiap baris yang terlihat sesuai dengan satu baris hasil.

Coba 72 karakter untuk isi pesan commit Git, 78 untuk email teks biasa, atau 80 untuk README. Angka ini hanya acuan. Alat menghitung karakter yang terlihat (klaster grafem). Huruf beraksen atau emoji keluarga bisa dihitung sebagai satu karakter meski terdiri dari beberapa titik kode. Karakter lebar bisa menempati dua kolom terminal.

## Cara menentukan posisi pergantian baris

Dengan batas 9 karakter, `one two three` menghasilkan `one two` di baris pertama dan `three` di baris kedua. Pergantian baris diutamakan pada spasi atau tab. Spasi dan tab di kedua ujung baris dihapus dan yang berurutan diubah menjadi satu spasi. Ini bisa mengubah indentasi kode sumber dan perataan kolom tabel.

Secara default, pemisah baris yang ada dipertahankan. Saat menempel paragraf dari PDF, gabungkan baris di dalam paragraf terlebih dahulu. Setiap pemisah tunggal diganti dengan satu spasi dan baris kosong antarparagraf tetap ada.

Agar URL atau pengenal panjang tetap utuh di baris tersendiri, nonaktifkan pemecahan kata. Panjang baris tersebut bisa melebihi batas. Gunakan [Hapus Pemisah Baris](../remove-line-breaks/) untuk menghapus pemisah lama tanpa menambahkan yang baru. Untuk mengirim pesan panjang dalam beberapa bagian, gunakan [Pemecah Teks](../text-splitter/).
