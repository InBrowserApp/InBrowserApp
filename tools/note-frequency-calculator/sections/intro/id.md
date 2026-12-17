## Cari frekuensi sebuah not

Masukkan nama not, frekuensi dalam hertz, atau nomor not MIDI. Dua kolom lainnya diperbarui saat Anda mengetik. Gunakan huruf A sampai G diikuti nomor oktaf. Untuk tuts hitam piano, gunakan kres atau mol. Contohnya, `F#4` dan `Gb4` adalah nada yang sama dalam temperamen sama.

Dengan A4 pada 440 Hz, C tengah adalah `C4`, not MIDI 60, sekitar 261.626 Hz. Sebagian perangkat lunak musik menyebut C tengah sebagai C3 atau C5. Gunakan nomor MIDI 60 untuk membandingkan tuts yang sama antarprogram.

## Apa arti selisih dalam sen?

Masukkan 445 Hz dengan A4 pada 440 Hz. Not terdekat adalah A4, dan input sekitar 19.56 sen lebih tinggi. Nilai negatif berarti input lebih rendah dari not. Satu semiton terdiri dari 100 sen.

Atur acuan A4 sesuai instrumen atau sesi Anda, dari 400 hingga 480 Hz. Nilai yang terakhir diubah tetap, sementara nilai lain menyesuaikan. Untuk mengukur suara dengan mikrofon, gunakan [Tuner Kromatis](/id/tools/chromatic-tuner/).

## Cara mengonversi nomor MIDI ke hertz

Dalam temperamen sama dua belas nada, naik 12 semiton menggandakan frekuensi. Untuk nomor MIDI n, frekuensi dalam hertz adalah `A4 × 2^((n − 69) / 12)`, dengan A4 sebagai frekuensi acuan. MIDI 69 adalah A4 dan MIDI 81 adalah A5.

Untuk frekuensi f, perhitungan sebaliknya adalah `69 + 12 × log₂(f / A4)`. Bilangan bulat terdekat menunjukkan not. Sisa pecahan semiton dikalikan 100 menghasilkan selisih bertanda dalam sen. Kalkulator ini menerima nada dengan nomor MIDI terdekat 0 sampai 127, dari C−1 hingga G9.
