## Bagaimana menukar 4–20 mA kepada nilai proses?

Masukkan nilai yang ditetapkan pada 4 mA dan 20 mA bagi pemancar linear. Pilih kuantiti yang diketahui dan masukkan bacaannya. Dua nilai lain dikemas kini serta-merta. Unit pilihan melabelkan bacaan dan lima titik penentukuran. Menukar label tidak menukar unit.

Bagi pemancar suhu yang ditetapkan kepada −50 °C pada 4 mA dan 150 °C pada 20 mA, bacaan 12 mA berada di tengah rentang. Suhunya ialah 50 °C. Di sini 4 mA mewakili permulaan julat walaupun suhunya di bawah sifar.

## Bagaimana mencari arus yang dijangka?

Rentang arus ialah 16 mA. Jika `A` dan `B` ialah nilai pada 4 dan 20 mA, pecahan rentang ialah `f = (I − 4) / 16` untuk arus dalam mA. Nilai proses ialah `A + f × (B − A)`. Untuk mengira semula daripada bacaan `x`, gunakan `f = (x − A) / (B − A)` dan `I = 4 + 16 × f`.

Dalam contoh suhu, 100 °C ialah 75% rentang maka arus dijangka ialah 16 mA. Julat menurun juga disokong. Bagi 10 bar pada 4 mA dan 0 bar pada 20 mA, 8 mA memberikan 7.5 bar.

## Memeriksa pemancar atau input PLC

Salin jadual untuk membandingkan bacaan dijangka pada 4, 8, 12, 16 dan 20 mA dengan paparan atau PLC. Jika mengukur voltan merentasi perintang yang diketahui, gunakan [hukum Ohm](/ms/tools/ohms-law-calculator/) dahulu. Contohnya 3 V merentasi 250 Ω memberikan 12 mA.

Nilai di luar rentang dikira melalui ekstrapolasi. Peranti mungkin mengehadkan output atau memberi isyarat kerosakan maka semak dokumentasinya sebelum mentafsir bacaan. Pengiraan ini menganggap isyarat linear. Bagi isyarat tekanan pembezaan yang masih memerlukan punca kuasa dua, peratus rentang tekanan bukan peratus aliran. Untuk julat isyarat linear lain gunakan [interpolasi linear](/ms/tools/linear-interpolation-calculator/).
