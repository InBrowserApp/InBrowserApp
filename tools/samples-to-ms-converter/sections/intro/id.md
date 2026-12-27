## Berapa milidetik satu sampel audio?

Pada 48 kHz, satu sampel sekitar 0,020833 ms dan pada 44,1 kHz sekitar 0,022676 ms. Gunakan laju sampel proyek dalam hertz seperti `48000`. Untuk stereo, hitung frame sampel. Sampel kiri dan kanan pada saat sama dihitung satu frame.

Untuk mengubah sampel ke milidetik, kalikan jumlah sampel dengan 1.000 lalu bagi laju sampel. Penundaan 480 sampel pada 48 kHz adalah `480 × 1000 / 48000 = 10 ms`. Periksa apakah perangkat lunak sudah mengompensasi penundaan sebelum memindahkan klip.

## Konversi milidetik ke sampel

Kalikan milidetik dengan laju sampel lalu bagi 1.000. Untuk penyuntingan 5 ms pada 44,1 kHz, hasilnya `5 × 44100 / 1000 = 220.5` sampel. Editor yang memindahkan klip dalam sampel bulat memerlukan pembulatan. Kalkulator membulatkan nilai tepat di tengah ke atas menjadi 221 sampel, sekitar 5,011338 ms.

Untuk delay berdasarkan tempo, gunakan [kalkulator BPM ke milidetik](/id/tools/bpm-to-ms-calculator/) dahulu lalu masukkan durasinya di sini.

## Berapa latensi yang ditambahkan buffer audio?

Buffer 256 sampel pada 48 kHz memuat sekitar 5,333 ms audio. Mengurangi ukuran buffer setengahnya mengurangi waktu itu setengah dan memberi komputer lebih sedikit waktu memproses tiap blok. Jika terdengar klik atau putus-putus, coba buffer lebih besar.

Tabel menunjukkan satu buffer. Perekaman dan pemantauan dapat melibatkan buffer input dan output, konverter, driver, serta plug-in. Untuk latensi pulang-pergi sebenarnya, ukur rekaman loopback. Untuk ruang rekaman gunakan [kalkulator ukuran file audio](/id/tools/audio-file-size-calculator/).
