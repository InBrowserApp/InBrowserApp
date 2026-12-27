## Bandingkan min sampel dengan sasaran

Ujian t satu sampel menilai sama ada min populasi berbeza daripada nilai tertentu apabila sisihan piawai populasi tidak diketahui. Tampalkan pemerhatian atau masukkan saiz sampel, min dan sisihan piawai sampel. Gunakan sisihan piawai yang dikira dengan penyebut varians `n − 1`. Semua pengiraan berjalan dalam pelayar anda.

Katakan pasukan penghantaran ingin menyemak sasaran 30 minit. Lapan masa penghantaran dalam minit ialah `29 30 31 32 32 33 34 35`. Minnya 32 dan sisihan piawai sampelnya 2. Perbezaannya ialah **2 minit**. Dengan 7 darjah kebebasan, statistik t kira-kira 2.828 dan nilai p dua hujung kira-kira 0.0255. Selang keyakinan 95% dua hujung bagi min populasi kira-kira 30.33 hingga 33.67 minit.

## Satu hujung atau dua hujung?

Pilih hipotesis alternatif sebelum melihat data. Gunakan ujian dua hujung jika perbezaan dalam kedua-dua arah penting. Jika soalan asal ialah sama ada min melebihi 30 minit, nilai p hujung atas kira-kira 0.0127. Menguji min di bawah 30 memberikan kira-kira 0.9873. Menukar hipotesis alternatif mengubah nilai p. Selang yang dipaparkan sentiasa menggunakan kedua-dua hujung.

Ralat piawai ialah `s / √n`. Bahagikan min sampel tolak sasaran dengan ralat piawai ini untuk mendapatkan t. Di bawah hipotesis nol dan andaian ujian, nilai p mengukur kebarangkalian statistik yang sekurang-kurangnya sama ekstrem dalam arah yang dipilih. Nilai p yang besar tidak membuktikan kesamaan.

## Bila menggunakan ujian lain

Pemerhatian harus bebas. Bagi sampel kecil, periksa kepencongan yang kuat dan nilai terpencil, dan gunakan ujian ini hanya jika populasi hampir normal. Untuk dua kumpulan bebas, gunakan [ujian t Welch](../two-sample-t-test-calculator/). Untuk dua ukuran pada unit yang sama, gunakan [ujian t berpasangan](../paired-t-test-calculator/). Untuk menganggar min tanpa menguji sasaran, gunakan [kalkulator selang keyakinan](../confidence-interval-calculator/).
