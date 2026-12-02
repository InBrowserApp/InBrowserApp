## Menggambar pohon dependensi sebuah kalimat

Mulai dari contoh atau masukkan kalimat dengan spasi di antara token, termasuk tanda baca. Pilih **Gunakan token** untuk memulai anotasi baru. Setiap baris mewakili satu token. Panah mengarah dari token induk ke token yang bergantung padanya, dengan label yang menunjukkan relasinya. Pohon langsung diperbarui setiap kali Anda mengedit baris.

## Memilih token induk dan relasi dependensi

Dalam contoh `She reads books .`, `reads` adalah akar. Pilih `reads` sebagai induk `She` dan masukkan `nsubj` sebagai relasi subjek. Pilih `reads` sebagai induk `books` dan masukkan `obj` sebagai relasi objek. Gunakan `punct` untuk tanda baca. Pohon dependensi dasar yang lengkap memiliki satu akar, dan setiap token lain dapat ditelusuri hingga ke akar melalui rangkaian induknya.

## Menggunakan kembali pohon dependensi dalam format CoNLL-U atau SVG

Pilih **Impor CoNLL-U** untuk menempelkan satu kalimat yang sudah dianotasi. Editor memperbarui kolom `HEAD` dan `DEPREL` pada baris kata serta menyertakan kolom dan komentar lainnya dalam hasil unduhan. Pilih **Unduh CoNLL-U** untuk menggunakan kembali anotasi yang telah selesai atau **Unduh SVG** untuk memasukkan diagram ke lembar kerja, slide, atau dokumen. Lihat [panduan format Universal Dependencies](https://universaldependencies.org/format.html) untuk mengetahui fungsi kesepuluh kolom.
