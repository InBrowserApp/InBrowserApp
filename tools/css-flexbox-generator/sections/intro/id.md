## Pusatkan elemen dengan CSS Flexbox

Pilih contoh terpusat dan salin CSS. Terapkan kelas `.container` pada elemen induk atau ganti selektor dengan milik Anda. Anak langsungnya menjadi item flex. Untuk memusatkan formulir masuk secara vertikal, beri induk tinggi tambahan, misalnya `min-height: 100dvh` untuk layar penuh.

Dengan `flex-direction: row` dalam tulisan horizontal, `justify-content` membagi ruang secara horizontal dan `align-items` menempatkan item secara vertikal. Beralih ke `column` menukar sumbunya. Awal baris mengikuti arah teks dokumen. Membalik baris mengubah urutan visual, tetapi navigasi keyboard tetap mengikuti urutan dokumen.

## Beri jarak pada bilah alat atau bungkus tag

Untuk bilah alat dengan dua kelompok, `space-between` mendorong keduanya ke ujung berlawanan saat ada ruang. `gap` sebesar 12px menjaga jarak setidaknya 12 piksel antara item yang berdekatan. Ini tidak menambah padding di sekitar kontainer. Jika anak tumbuh memenuhi seluruh ruang, perubahan `justify-content` mungkin tidak terlihat.

Coba contoh pembungkusan dan ubah jumlah item. Dengan `flex-wrap: wrap`, item pindah ke baris baru saat tidak lagi muat. Gunakan `align-content` untuk menempatkan baris sebagai kelompok ketika ada ruang tambahan melintasi baris. Ini tidak berpengaruh dengan `nowrap`.

Setiap baris flex membagi ruang secara terpisah. Jika kartu harus sejajar dalam kolom di beberapa baris, coba [Generator CSS Grid](/id/tools/css-grid-generator/).
