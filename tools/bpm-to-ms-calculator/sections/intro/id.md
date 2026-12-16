## Cara mengatur waktu delay dari BPM

Masukkan tempo lagu dalam ketukan per menit (BPM). Tabel mengasumsikan **satu ketukan adalah not seperempat**. Cari panjang not di kolom pertama dan pilih waktu untuk menyalinnya. Tempel angka ke plug-in delay yang diatur dalam milidetik (ms), atau atur pada pedal. Nilai dibulatkan hingga dua desimal dan disalin dengan titik desimal tanpa satuan.

Jika hanya memiliki rekaman, perkirakan temponya dengan [Detektor BPM](/id/tools/bpm-detector/). Anda juga dapat mengetuk mengikuti [Metronom Online](/id/tools/metronome/).

## Waktu delay biasa, bertitik, dan triplet

Satu menit berisi 60.000 milidetik. Bagi 60.000 dengan BPM untuk mendapatkan durasi not seperempat. Pada **120 BPM**, not seperempat berlangsung **500 ms**. Not seperdelapan (`1/8`) berlangsung setengahnya.

- Not seperdelapan biasa memerlukan **250 ms**.
- Not seperdelapan bertitik menambah setengah panjang awalnya, menjadi **375 ms**. Setiap gema muncul tiga not seperenambelas setelah sebelumnya.
- Tiga not seperdelapan triplet muat dalam satu not seperempat. Masing-masing memerlukan dua pertiga not seperdelapan biasa, sekitar **166,67 ms**.

## Bagaimana jika ketukannya not seperempat bertitik?

Periksa satuan ketukan pada partitur. Misalnya, dalam 6/8 tanda 80 not seperempat bertitik per menit setara dengan **120 not seperempat per menit**. Masukkan 120 untuk mendapatkan panjang not yang benar. Not seperempat bertitik (`1/4` pada kolom bertitik) kemudian berlangsung **750 ms**.
