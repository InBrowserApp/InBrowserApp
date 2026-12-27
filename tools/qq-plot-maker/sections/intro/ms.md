## Bagaimanakah cara membaca plot Q-Q normal?

Tampal satu lajur ukuran atau reja model ke dalam Sampel A. Paksi mencancang menunjukkan pemerhatian yang disusun mengikut tertib menaik. Paksi mengufuk menunjukkan kuantil taburan normal piawai yang sepadan. Jika titik-titik hampir membentuk garis lurus, bentuk taburan sampel secara umumnya menyerupai taburan normal.

Dalam contoh ini, median 6 dipadankan dengan kuantil normal piawai 0. Nilai terbesar, iaitu 15, berada di atas garis rujukan. Nilai ini lebih tinggi daripada jangkaan berdasarkan serakan data di bahagian tengah. Semak rekod asal dan corak titik berhampiran sebelum menganggapnya sebagai nilai terpencil. Plot Q-Q sahaja tidak dapat membuktikan kenormalan.

## Bagaimanakah kuantil normal dan garis rujukan dikira?

Bagi pemerhatian berpangkat i daripada n nilai yang telah disusun, kebarangkalian untuk memplot titik ialah `(i − a) / (n + 1 − 2a)`. Seperti fungsi `ppoints` dalam R, nilai a ialah 3/8 bagi 10 pemerhatian atau kurang dan 1/2 bagi lebih daripada 10 pemerhatian. Fungsi songsang bagi fungsi taburan kumulatif normal piawai menukarkan setiap kebarangkalian kepada koordinat mengufuk. Kaedah penentuan kebarangkalian yang lain boleh menghasilkan sedikit perbezaan pada kedudukan titik di ekor taburan.

Kuartil pertama dan ketiga sampel masing-masing dipadankan dengan kuantil teori yang sepadan. Garis rujukan melalui kedua-dua titik ini. Dalam contoh ini, kuartil sampel ialah 4 dan 8. Nilai antara dua pangkat berturutan diperoleh melalui interpolasi linear. Nilai berulang dikekalkan dan boleh membentuk tangga dengan deretan titik mengufuk. Jika kedua-dua kuartil sama, garis tidak dipaparkan.

## Bagaimanakah cara membandingkan dua sampel berlainan saiz?

Gunakan unit yang sama bagi kedua-dua sampel. Sampel A diplot pada paksi mengufuk dan B pada paksi mencancang. Nilai setiap sampel disusun secara berasingan. Jika saiz sama, nilai terkecil daripada setiap sampel dipadankan dahulu, diikuti nilai kedua terkecil dan seterusnya. Jika saiz berbeza, bilangan pasangan mengikut saiz sampel yang lebih kecil. Untuk sampel yang lebih besar, nilai minimum diletakkan pada 0% dan maksimum pada 100%. Semua pangkat di antaranya dijarakkan sama rata untuk interpolasi linear.

Dalam contoh ini, pasangan kedua daripada 6 pasangan terletak pada 20%. Nilai sampel A ialah 3.6 dan B ialah 4. Titik itu berada di atas garis `y = x` kerana nilai B lebih besar. Anjakan yang hampir selari dengan garis tersebut menunjukkan kemungkinan perbezaan lokasi taburan. Perubahan kecerunan pula boleh menandakan perbezaan serakan. CSV mengandungi semua pasangan walaupun beberapa titik bertindih.
