## Periksa fail model Safetensors

Buka atau lepaskan fail `.safetensors` daripada peranti anda untuk melihat tensor yang terkandung di dalamnya. Anda boleh memeriksa checkpoint, penyesuai LoRA atau satu bahagian daripada model yang dipecahkan kepada beberapa fail. Cuba pemapar dengan fail contoh. Pelayar membaca nilai panjang pada permulaan fail dan pengepala JSON, jadi fail bersaiz beberapa gigabait boleh diperiksa tanpa memuatkan pemberat model ke dalam memori atau memuat naiknya.

## Cari nama, bentuk dan jenis data tensor

Cari nama lapisan atau parameter, seperti `encoder` atau `weight`. Setiap baris menunjukkan bentuk yang dinyatakan, jenis data dan bilangan bait yang digunakan oleh tensor tersebut. Contohnya, `[768, 768]` menerangkan sebuah matriks, `F16` ialah jenis titik apung 16 bit dan `BF16` ialah bfloat16. Gunakan maklumat ini untuk membandingkan lapisan atau menyemak sama ada nama dan dimensi tensor dalam checkpoint menepati jangkaan.

## Baca metadata checkpoint dan penyesuai LoRA

Safetensors boleh menyimpan medan teks tersuai dalam pengepala fail. Bergantung pada alat yang mengeksport fail, medan ini mungkin mencatatkan tetapan latihan, pustaka yang menulis fail atau format pemberat. Salin metadata sebagai JSON untuk disimpan bersama catatan anda. Buka fail bagi setiap bahagian model secara berasingan untuk melihat tensor dan medannya.
