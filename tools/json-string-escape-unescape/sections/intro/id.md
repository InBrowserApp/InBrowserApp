## Cara melakukan escape pada teks untuk JSON

Ketik atau tempel teks di kolom **Teks biasa**. Kolom **String JSON** menampilkan nilai lengkap yang diapit tanda kutip ganda. Anda bisa langsung menempelkannya setelah kunci seperti `"message":`. Misalnya, `Dia menyapa dengan "Halo".` menjadi `"Dia menyapa dengan \"Halo\"."`. Pilih **Salin string** untuk menyalin nilai persis seperti yang ditampilkan. Teks Anda tetap di tab browser ini.

Tanda kutip ganda menjadi `\"`, garis miring terbalik menjadi `\\`, karakter baris baru menjadi `\n`, dan tab menjadi `\t`. Jalur Windows `C:\notes\plan.txt` menjadi `"C:\\notes\\plan.txt"`. Dengan menggandakan garis miring terbalik, bagian `\n` di awal jalur tetap terbaca sebagai teks dan tidak berubah menjadi baris baru. Huruf biasa dan emoji bisa tetap ditulis apa adanya dalam JSON.

## Cara melakukan unescape pada string JSON

Tempel nilai dari log atau respons API di kolom **String JSON**. Anda bisa menyertakan tanda kutip ganda di kedua ujungnya atau hanya menempelkan teks di antaranya. Baik `"first\nsecond"` maupun `first\nsecond` menghasilkan dua baris. Pilih **Salin teks** untuk menyalin kedua baris itu tanpa tanda kutip yang mengapitnya.

Alat ini mengurai satu lapis escape setiap kali Anda memasukkan string. Misalnya, `"first\\nsecond"` menghasilkan satu baris `first\nsecond` yang berisi garis miring terbalik diikuti huruf `n`. Jika muncul pesan kesalahan, periksa apakah ada urutan escape yang belum lengkap, baris baru yang dimasukkan langsung, atau tanda kutip ganda yang belum di-escape. Urutan escape Unicode seperti `\u00E9` memerlukan empat digit heksadesimal.

## Cara memasukkan dokumen JSON ke dalam nilai JSON lain

Beberapa API memerlukan string yang berisi satu dokumen JSON lengkap. Tempel `{"id":42}` di kolom **Teks biasa** untuk mendapatkan `"{\"id\":42}"`. Alat ini memperlakukan dokumen sebagai teks sehingga spasi, baris baru, dan cara penulisan angka tetap sama. Alat ini tidak memvalidasi atau memformat ulang dokumen di dalam string.

Gunakan [Pemformat JSON](/id/tools/json-formatter/) untuk memeriksa seluruh objek atau array dan mengatur indentasinya. Untuk mengubah huruf menjadi notasi titik kode Unicode seperti `U+00E9`, gunakan [Pengodean / Penguraian Escape Unicode](/id/tools/unicode-escape-unescape/).
