## Jana jadual kebenaran daripada formula

Masukkan satu ungkapan menggunakan huruf tunggal A hingga Z. Huruf kecil dan besar merujuk pemboleh ubah yang sama. Penjana menyenaraikan semua gabungan dengan lajur mengikut abjad, `0` untuk palsu dan `1` untuk benar. Dengan n pemboleh ubah berbeza terdapat 2ⁿ baris, jadi tiga pemboleh ubah menghasilkan lapan baris.

Contohnya, `P → Q` palsu hanya apabila P benar dan Q palsu. Muat contoh `(P → Q) ↔ (¬P ∨ Q)`. Kedua-dua sisi sepadan pada setiap baris, jadi hasilnya sentiasa benar. Tunjukkan lajur perantaraan untuk membandingkan kedua-duanya. Salin lajur yang kelihatan sebagai teks dipisahkan tab untuk ditampal ke hamparan.

## Operator logik dan susunan penilaian

Gunakan butang simbol atau pintasan berikut, daripada keutamaan tertinggi hingga terendah.

- **NOT** — `¬`, `!`, `~` atau `NOT` membalikkan nilai kebenaran.
- **AND** — `∧`, `&`, `&&` atau `AND` memerlukan kedua-dua input benar.
- **OR eksklusif** — `⊕`, `^` atau `XOR` benar apabila input berbeza.
- **OR** — `∨`, `|`, `||` atau `OR` memerlukan sekurang-kurangnya satu input benar.
- **Implikasi** — `→`, `->` atau `=>` palsu hanya apabila premis benar dan kesimpulan palsu.
- **Kesetaraan** — `↔`, `<->`, `<=>` atau `IFF` benar apabila kedua-dua nilai sepadan.

Kurungan mengatasi susunan ini. Implikasi dikumpulkan dari kanan, jadi `P → Q → R` bermaksud `P → (Q → R)`. Pisahkan operator perkataan daripada huruf dengan ruang. Tulis `A AND B`, bukan `AB`.

## Cara membaca hasil

**Tautologi** seperti `P ∨ ¬P` sentiasa benar. **Percanggahan** seperti `P ∧ ¬P` sentiasa palsu. **Kontingensi** seperti `P ⊕ Q` mempunyai baris benar dan palsu.

Jika nilai output sudah ada dan anda mahukan ungkapan lebih ringkas, gunakan [Penyelesai Peta Karnaugh](/ms/tools/karnaugh-map-solver/). Untuk menguji litar dengan get dan suis, cuba [Simulator Litar Logik](/ms/tools/logic-circuit-simulator/).
