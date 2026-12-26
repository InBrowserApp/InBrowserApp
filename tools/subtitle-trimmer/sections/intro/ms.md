## Cara memotong sarikata mengikut klip video

Apabila anda memotong petikan daripada rakaman yang lebih panjang, fail sarikata asal masih menggunakan garis masa seluruh rakaman. Pilih fail SRT atau WebVTT, kemudian masukkan masa mula dan tamat yang sama seperti dalam penyunting video. Gunakan kedudukan tamat pada garis masa asal, bukan tempoh klip. Biarkan tamat kosong untuk mengekalkan semua kandungan selepas mula.

Semak cap masa baharu dan muat turun fail. Untuk pemain yang mencari sarikata mengikut nama, letakkan video dan sarikata dalam folder yang sama dengan nama sepadan, seperti `demo.mp4` dan `demo.srt`.

## Apa yang berlaku pada titik potong?

Untuk klip dari **01:30 hingga 02:00**, sarikata pada 01:32–01:35 muncul pada 00:02–00:05. Dua saat pertama tanpa sarikata dikekalkan. Masa juga boleh dimasukkan dalam saat hingga tiga tempat perpuluhan, jadi 90.5 dan 01:30.500 menandakan saat yang sama.

Sarikata dari 01:29 hingga 01:31 dikekalkan dari 00:00 hingga 00:01. Sarikata yang tamat tepat pada 01:30 atau bermula tepat pada 02:00 dikecualikan. Teks penuh sarikata yang merentasi titik potong dikekalkan; semak perkataannya dengan audio.

## Format fail dan masa

Muat turun menggunakan UTF-8 dan format sarikata asal. Entri SRT dinomborkan semula dari 1. Fail WebVTT kendiri mengekalkan pengecam dan kedudukan cue. Segmen penstriman dengan X-TIMESTAMP-MAP memerlukan garis masa kendiri terlebih dahulu.

Gunakan [Pemotong Video](/ms/tools/video-trimmer/) untuk memotong video. Jika sarikata semakin tidak segerak semasa main balik, gunakan [Penyegerakan Masa Sarikata](/ms/tools/subtitle-drift-fixer/) untuk membetulkan hanyutan.
