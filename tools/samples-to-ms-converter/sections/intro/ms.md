## Berapa milisaat bagi satu sampel audio?

Pada 48 kHz satu sampel kira-kira 0.020833 ms dan pada 44.1 kHz kira-kira 0.022676 ms. Gunakan kadar sampel projek dalam hertz seperti `48000`. Untuk stereo, kira bingkai sampel. Sampel kiri dan kanan pada masa sama dikira satu bingkai.

Untuk menukar sampel kepada milisaat, darab bilangan sampel dengan 1,000 dan bahagi kadar sampel. Kelewatan 480 sampel pada 48 kHz ialah `480 × 1000 / 48000 = 10 ms`. Semak sama ada perisian sudah mengimbangi kelewatan sebelum mengalihkan klip.

## Tukar milisaat kepada sampel

Darab masa dalam milisaat dengan kadar sampel dan bahagi 1,000. Bagi suntingan 5 ms pada 44.1 kHz, hasilnya `5 × 44100 / 1000 = 220.5` sampel. Editor yang mengalihkan klip dalam sampel penuh memerlukan pembundaran. Penukar membundarkan nilai separuh ke atas kepada 221 sampel di sini, kira-kira 5.011338 ms.

Untuk kelewatan berasaskan tempo, gunakan [kalkulator BPM kepada milisaat](/ms/tools/bpm-to-ms-calculator/) dahulu kemudian masukkan tempohnya di sini.

## Berapa latensi ditambah oleh penimbal audio?

Penimbal 256 sampel pada 48 kHz memuatkan kira-kira 5.333 ms audio. Mengurangkan saiz penimbal separuh mengurangkan masa itu separuh dan memberi komputer kurang masa untuk memproses setiap blok. Jika terdengar klik atau putus-putus, cuba penimbal lebih besar.

Jadual menunjukkan satu penimbal. Rakaman dan pemantauan boleh melibatkan penimbal input dan output, penukar, pemacu dan pemalam. Untuk latensi pergi-balik sebenar, ukur rakaman loopback. Untuk ruang rakaman gunakan [kalkulator saiz fail audio](/ms/tools/audio-file-size-calculator/).
