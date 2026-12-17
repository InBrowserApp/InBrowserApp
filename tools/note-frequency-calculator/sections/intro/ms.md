## Cari frekuensi not

Masukkan nama not, frekuensi dalam hertz atau nombor not MIDI. Dua medan lain dikemas kini semasa anda menaip. Gunakan huruf A hingga G diikuti nombor oktaf. Untuk kekunci hitam piano, gunakan tanda syap atau flet. Contohnya, `F#4` dan `Gb4` ialah nada yang sama dalam temperamen sama.

Apabila A4 ditetapkan kepada 440 Hz, C tengah ialah `C4`, not MIDI 60, pada kira-kira 261.626 Hz. Sesetengah perisian muzik melabelkan C tengah sebagai C3 atau C5. Gunakan nombor MIDI 60 untuk membandingkan kekunci yang sama antara program.

## Apakah maksud perbezaan dalam sen?

Masukkan 445 Hz dengan A4 pada 440 Hz. Not terdekat ialah A4, dan input kira-kira 19.56 sen lebih tinggi. Nilai negatif bermaksud input lebih rendah daripada not. Terdapat 100 sen dalam satu semiton.

Tetapkan rujukan A4 mengikut alat muzik atau sesi anda, dari 400 hingga 480 Hz. Nilai yang terakhir diubah kekal sementara nilai lain diselaraskan. Untuk mengukur bunyi dengan mikrofon, gunakan [Penala Kromatik](/ms/tools/chromatic-tuner/).

## Cara nombor MIDI ditukar kepada hertz

Dalam temperamen sama dua belas nada, naik 12 semiton menggandakan frekuensi. Bagi nombor MIDI n, frekuensi dalam hertz ialah `A4 × 2^((n − 69) / 12)`, dengan A4 sebagai frekuensi rujukan. MIDI 69 ialah A4 dan MIDI 81 ialah A5.

Bagi frekuensi f, pengiraan sebaliknya ialah `69 + 12 × log₂(f / A4)`. Nombor bulat terdekat memberikan not. Baki pecahan semiton didarab dengan 100 memberikan perbezaan bertanda dalam sen. Kalkulator ini menerima nada dengan nombor MIDI terdekat 0 hingga 127, dari C−1 hingga G9.
