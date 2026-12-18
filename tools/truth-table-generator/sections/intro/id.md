## Buat tabel kebenaran dari rumus

Masukkan satu ekspresi dengan huruf tunggal A hingga Z. Huruf kecil dan besar merujuk variabel yang sama. Generator mencantumkan semua kombinasi dengan kolom berurutan alfabetis, `0` untuk salah dan `1` untuk benar. Dengan n variabel berbeda ada 2ⁿ baris, jadi tiga variabel menghasilkan delapan baris.

Contohnya, `P → Q` salah hanya ketika P benar dan Q salah. Muat contoh `(P → Q) ↔ (¬P ∨ Q)`. Kedua sisi cocok pada setiap baris sehingga hasil selalu benar. Tampilkan kolom perantara untuk membandingkan kedua sisi. Salin kolom yang terlihat sebagai teks dipisahkan tab untuk ditempel ke spreadsheet.

## Operator logika dan urutan evaluasi

Gunakan tombol simbol atau pintasan berikut, dari prioritas tertinggi hingga terendah.

- **NOT** — `¬`, `!`, `~`, atau `NOT` membalik nilai kebenaran.
- **AND** — `∧`, `&`, `&&`, atau `AND` memerlukan kedua masukan benar.
- **OR eksklusif** — `⊕`, `^`, atau `XOR` benar ketika masukan berbeda.
- **OR** — `∨`, `|`, `||`, atau `OR` memerlukan setidaknya satu masukan benar.
- **Implikasi** — `→`, `->`, atau `=>` salah hanya jika premis benar dan kesimpulan salah.
- **Ekuivalensi** — `↔`, `<->`, `<=>`, atau `IFF` benar ketika kedua nilai sama.

Tanda kurung mengubah urutan. Implikasi dikelompokkan dari kanan, jadi `P → Q → R` berarti `P → (Q → R)`. Pisahkan operator kata dari huruf dengan spasi. Tulis `A AND B`, bukan `AB`.

## Cara membaca hasil

**Tautologi** seperti `P ∨ ¬P` selalu benar. **Kontradiksi** seperti `P ∧ ¬P` selalu salah. **Kontingensi** seperti `P ⊕ Q` memiliki baris benar dan salah.

Jika nilai keluaran sudah ada dan Anda ingin ekspresi yang lebih sederhana, gunakan [Pemecah Peta Karnaugh](/id/tools/karnaugh-map-solver/). Untuk menguji rangkaian dengan gerbang dan sakelar, coba [Simulator Rangkaian Logika](/id/tools/logic-circuit-simulator/).
