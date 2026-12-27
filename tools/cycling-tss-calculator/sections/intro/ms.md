## Cara mengira TSS berbasikal

Masukkan kuasa ambang fungsian (FTP) pada tarikh kayuhan dan kuasa ternormal (NP) yang dilaporkan oleh komputer basikal atau aplikasi latihan. Gunakan masa pemasa aktiviti berjalan, tidak termasuk jeda. Anda boleh memasukkan 90 minit atau 1 jam 30 minit. Medan masa kosong dikira sebagai sifar.

Untuk mengimport kayuhan, buka aktiviti FIT dengan satu sesi berbasikal. Kalkulator membaca medan `normalized_power` dan `total_timer_time` yang direkodkan; FTP perlu dimasukkan secara berasingan. Sesetengah peranti merekod sampel kuasa tanpa menyimpan NP. Kalkulator tidak membina semula NP daripada sampel atau menggantikannya dengan kuasa purata.

## Skor Tekanan Latihan dan Faktor Intensiti

Faktor Intensiti (IF) ialah kuasa ternormal dibahagi dengan FTP. Darab tempoh kayuhan dalam jam dengan kuasa dua IF dan kemudian dengan 100 untuk mendapatkan Skor Tekanan Latihan (TSS) berasaskan kuasa.

Bagi kayuhan 90 minit dengan NP 200 W dan FTP 250 W, IF ialah `200 ÷ 250 = 0.8`. Kayuhan memperoleh `1.5 × 0.8² × 100 = 96` TSS, iaitu 64 mata sejam. Satu jam pada FTP memberikan 100 TSS. Usaha pendek yang berat boleh mempunyai IF melebihi 1. Pengiraan menggunakan nisbah yang belum dibundarkan.

## Mengapa skor saya berbeza daripada aplikasi latihan?

Kuasa ternormal memberi lebih berat kepada usaha kuat berbanding purata biasa. Perbezaannya boleh besar pada laluan berbukit atau semasa latihan selang. Semak FTP pada tarikh kayuhan, cara jeda dikendalikan dan sama ada aplikasi mengira semula NP. Skor kadar denyutan jantung dan larian menggunakan kaedah lain. Dua kayuhan dengan TSS yang sama boleh mempunyai corak intensiti yang sangat berbeza.

Lihat [formula TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Gunakan [kalkulator zon kuasa berbasikal](/ms/tools/cycling-power-zone-calculator/) untuk menukar FTP kepada julat latihan atau [eksport sampel FIT ke CSV](/ms/tools/fit-to-csv-converter/) untuk memeriksa watt yang direkodkan.
