## Bagaimana cara membaca Q-Q plot normal?

Tempel satu kolom hasil pengukuran atau residual model ke Sampel A. Sumbu vertikal menunjukkan pengamatan yang diurutkan dari kecil ke besar. Sumbu horizontal menunjukkan kuantil distribusi normal baku yang bersesuaian. Jika titik-titik hampir membentuk garis lurus, bentuk distribusi sampel secara umum menyerupai distribusi normal.

Dalam contoh, median 6 berpasangan dengan kuantil normal baku 0. Nilai terbesar, yaitu 15, berada di atas garis acuan. Nilai ini lebih besar daripada yang diperkirakan dari sebaran bagian tengah data. Periksa catatan asli dan pola titik di sekitarnya sebelum menganggapnya sebagai pencilan. Q-Q plot saja tidak dapat membuktikan normalitas.

## Bagaimana kuantil normal dan garis acuan dihitung?

Untuk pengamatan berperingkat i dari n nilai yang telah diurutkan, probabilitas yang digunakan adalah `(i − a) / (n + 1 − 2a)`. Seperti pada fungsi `ppoints` di R, a bernilai 3/8 jika jumlah pengamatan paling banyak 10 dan 1/2 jika lebih dari 10. Invers fungsi distribusi kumulatif normal baku mengubah setiap probabilitas menjadi koordinat horizontal. Cara lain untuk menentukan probabilitas dapat sedikit menggeser titik di bagian ekor distribusi.

Kuartil pertama dan ketiga sampel masing-masing dipasangkan dengan kuantil teoretisnya. Garis acuan melewati kedua titik tersebut. Dalam contoh, kuartil sampel bernilai 4 dan 8. Nilai di antara dua peringkat yang berurutan dihitung dengan interpolasi linear. Nilai berulang tetap disertakan sehingga titik-titik dapat membentuk anak tangga mendatar. Jika kedua kuartil sama, garis tidak ditampilkan.

## Bagaimana cara membandingkan dua sampel yang berbeda ukuran?

Gunakan satuan yang sama untuk kedua sampel. Sampel A berada pada sumbu horizontal dan B pada sumbu vertikal. Setiap sampel diurutkan secara terpisah. Jika ukurannya sama, kedua nilai terkecil dipasangkan, lalu kedua nilai terkecil berikutnya, dan seterusnya. Jika berbeda, jumlah pasangan mengikuti ukuran sampel yang lebih kecil. Pada sampel yang lebih besar, nilai minimum berada di 0% dan maksimum di 100%. Semua peringkat di antaranya ditempatkan dengan jarak yang sama untuk interpolasi linear.

Dalam contoh, pasangan kedua dari 6 pasangan berada di posisi 20%. Sampel A menghasilkan 3,6 dan B menghasilkan 4. Karena B lebih besar, titik ini berada di atas garis `y = x`. Pergeseran yang hampir sejajar dengan garis tersebut mengisyaratkan perbedaan lokasi distribusi. Perubahan kemiringan mengisyaratkan perbedaan tingkat penyebaran. CSV memuat semua pasangan, termasuk titik yang bertumpuk.
