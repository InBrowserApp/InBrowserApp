## Tukar parameter URL kepada JSON

Tampal rentetan pertanyaan, isi borang yang dikodkan sebagai `application/x-www-form-urlencoded` atau URL HTTP atau HTTPS penuh. Hasil dikemas kini semasa anda menaip. Hanya pertanyaan ditukar; alamat halaman dan fragmen selepas `#` tidak disertakan. Penukaran berlaku dalam pelayar tanpa membuka URL atau memuat naik data.

Contohnya, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` menjadi `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Ini berguna untuk menghasilkan semula permintaan API atau menyemak penapis yang menerima beberapa nilai.

- Tanda tambah mewakili ruang. Gunakan `%2B` untuk tanda tambah literal, `%26` untuk ampersan dalam nilai dan `%23` untuk tanda pagar. Nilai dinyahkod sekali menggunakan UTF-8.
- Kunci tanpa nilai seperti `flag` atau `flag=` menghasilkan rentetan kosong. Nombor dan boolean kekal sebagai teks, jadi ID seperti `007` mengekalkan sifar di hadapan.
- Kunci berulang membentuk tatasusunan mengikut urutan nilai muncul. Kurungan siku dan titik ialah sebahagian daripada kunci. Contohnya, `item[]=a&item[]=b` menghasilkan `{"item[]":["a","b"]}`.

## Tukar JSON kembali kepada rentetan pertanyaan

Gunakan “Tukar arah” untuk meletakkan hasil dalam kotak input, atau tukar arah sebelum menampal JSON. Masukkan objek rata seperti `{"active":true,"id":[7,8]}`. Hasilnya ialah `active=true&id=7&id=8` tanpa tanda soal di hadapan. Gunakan [pembina URL](../url-parser-builder/) untuk menggabungkannya dengan alamat halaman.

Tatasusunan menjadi parameter berulang. Objek bersarang, null dan tatasusunan kosong tidak mempunyai satu perwakilan borang standard. Pilih format yang dijangka oleh API sebelum menukarnya. Untuk rentetan JSON yang dibenamkan dalam satu parameter, gunakan [pengekod komponen URL](../url-component-encoder-decoder/).

## Apakah yang berubah dalam penukaran pergi balik?

Satu nilai menjadi rentetan walaupun asalnya nombor atau tatasusunan satu unsur. Nilai dengan kunci yang sama dikumpulkan dan ruang ditulis sebagai `+`. Ejaan dan urutan parameter boleh berubah. Simpan URL asal jika perkhidmatan memerlukan padanan tepat, contohnya pada pautan muat turun bertandatangan.
