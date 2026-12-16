## Tengahkan elemen dengan CSS Flexbox

Pilih contoh berpusat dan salin CSS. Gunakan kelas `.container` pada elemen induk atau gantikan pemilih dengan pemilih anda. Anak langsungnya menjadi item flex. Untuk menengahkan borang log masuk secara menegak, berikan ketinggian tambahan kepada induk, contohnya `min-height: 100dvh` untuk skrin penuh.

Dengan `flex-direction: row` dalam tulisan mendatar, `justify-content` mengagihkan ruang secara mendatar dan `align-items` meletakkan item secara menegak. Tukar kepada `column` dan paksi bertukar. Permulaan baris mengikut arah teks dokumen. Membalikkan baris mengubah susunan visual tetapi navigasi papan kekunci kekal mengikut susunan dokumen.

## Jarakkan bar alat atau balut tag

Untuk bar alat dengan dua kumpulan, `space-between` menolak kedua-duanya ke hujung bertentangan apabila ada ruang. `gap` 12px memastikan sekurang-kurangnya 12 piksel antara item bersebelahan. Ia tidak menambah padding di sekeliling bekas. Jika anak membesar untuk memenuhi semua ruang, perubahan `justify-content` mungkin tidak kelihatan.

Cuba contoh pembalutan dan ubah bilangan item. Dengan `flex-wrap: wrap`, item beralih ke baris baharu apabila tidak lagi muat. Gunakan `align-content` untuk meletakkan baris sebagai satu kumpulan apabila ada ruang tambahan merentasi baris. Ia tidak berkesan dengan `nowrap`.

Setiap baris flex mengagihkan ruang secara berasingan. Jika kad perlu sejajar dalam lajur merentasi beberapa baris, cuba [Penjana CSS Grid](/ms/tools/css-grid-generator/).
