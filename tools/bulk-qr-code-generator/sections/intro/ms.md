## Jana kod QR daripada senarai atau hamparan

Tampal satu pautan, nombor tiket atau ID aset pada setiap baris. Untuk menamakan fail, salin dua lajur serentak daripada Excel atau Google Sheets. Letakkan nama fail dalam lajur pertama dan kandungan yang akan dibaca semasa imbasan dalam lajur kedua. Jangan sertakan baris tajuk. Aksara tab antara kedua-dua sel memisahkan nama fail daripada nilai.

Contohnya, jika baris pertama mengandungi `Desk 7` dan `https://example.org/7`, nama fail PNG pertama ialah `001-Desk 7.png`. Apabila diimbas, kod itu hanya memaparkan URL. Jika anda menampal satu lajur nilai sahaja, fail akan diberi nama bernombor seperti `001.png`. Penomboran membezakan fail yang namanya sama. Penjana melangkau baris kosong dan menggantikan aksara yang tidak selamat digunakan dalam nama fail.

## Patutkah saya memilih PNG atau SVG?

Imej PNG berukuran 768 × 768 piksel dan sesuai untuk dokumen serta slaid. Pilih SVG jika anda mahu mengubah saiz kod untuk cetakan tanpa mengaburkan tepinya. Kekalkan ruang putih di sekeliling setiap kod. Untuk mencetak helaian kod berserta kapsyen, gunakan alat [Jana Label Kod Bar dan Kod QR Secara Pukal](/ms/tools/bulk-barcode-label-generator/).

## Semak kod sebelum berkongsi

Kod QR yang dijana bersifat statik. Pelayar mengekod teks yang anda berikan secara langsung tanpa membuka pautan atau membuat ubah hala. Jika alamat yang dikodkan berubah, anda perlu menjana imej baharu. Sesiapa yang mempunyai imej itu boleh membaca nilainya.

Untuk mengehadkan penggunaan memori, anda boleh memproses sehingga 500 baris sekali gus. Letakkan setiap nilai pada satu baris tanpa aksara tab dalam nilai tersebut. Pada tahap pembetulan ralat M, had setiap kod ialah 2,331 bait. Setiap aksara bukan ASCII boleh menggunakan beberapa bait UTF-8. Nilai yang lebih pendek menghasilkan kod yang kurang padat. Sebelum mencetak semua kod, uji beberapa imej pada saiz cetakan sebenar menggunakan [Pembaca Kod QR](/ms/tools/qr-code-reader/).
