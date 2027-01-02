## Apakah sinki haba yang sesuai?

Gunakan rintangan terma maksimum untuk menyenarai pendek sinki haba bagi satu komponen kuasa pada beban tetap. Semakin rendah nilai dalam °C/W, semakin kecil kenaikan suhu bagi aliran haba yang sama. Nilai berangka dalam K/W adalah sama. Bandingkan spesifikasi mengikut aliran udara dan orientasi pemasangan yang dijangka di dalam perumah peralatan.

Masukkan **kuasa yang dilesapkan sebagai haba**. Jangan sertakan kuasa yang dihantar kepada beban. Contohnya, pengatur voltan linear dengan susutan voltan 5 V pada arus 2 A melesapkan kira-kira 10 W jika arus bekalan pengatur itu sendiri diabaikan. Bagi beban berintangan, gunakan [kalkulator hukum Ohm](../ohms-law-calculator/) untuk mengira kuasa.

Gunakan suhu udara tertinggi yang dijangka berhampiran sinki haba. Pilih had reka bentuk yang lebih rendah daripada suhu simpang maksimum mutlak komponen. Semak nilai **RθJC** pada helaian data bagi permukaan selongsong komponen yang disambungkan ke sinki haba. Gunakan **RθCS** bagi pad atau pes terma serta sentuhan selepas pemasangan. Jangan gantikan mana-mana nilai ini dengan rintangan dari simpang ke persekitaran.

## Bagaimanakah rintangan terma sinki haba dikira?

Rintangan maksimum yang dibenarkan dari sinki haba ke persekitaran ialah `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Andaikan pelesapan kuasa ialah 10 W, suhu persekitaran 40 °C dan had suhu simpang 100 °C. Jika rintangan dari simpang ke selongsong ialah 1.5 °C/W dan rintangan antara muka ialah 0.5 °C/W, sinki haba mesti mempunyai rintangan **4 °C/W atau kurang**. Nilai maksimum yang dipaparkan dibundarkan ke bawah jika perlu.

Masukkan nilai rintangan sinki haba 3 °C/W untuk menyemak suhu. Bermula pada 40 °C, tambahkan kenaikan suhu 30 °C pada sinki haba, 5 °C pada antara muka dan 15 °C di dalam komponen. Suhu tapak sinki haba mencapai 70 °C, selongsong 75 °C dan simpang 90 °C. Margin yang tinggal ialah 10 °C.

## Bilakah anggaran ini sesuai digunakan?

Model rintangan bersiri ini mengandaikan hampir semua haba mengalir melalui selongsong dan sinki haba. Model ini tidak mengambil kira aliran haba yang besar melalui papan litar, sinki haba yang dikongsi oleh beberapa komponen atau denyut singkat. Aliran udara, tekanan sentuhan dan kehilangan kuasa boleh berubah semasa operasi. Sahkan suhu dalam keadaan operasi paling buruk sebelum bergantung pada anggaran ini.
