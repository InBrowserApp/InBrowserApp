## Periksa file model Safetensors

Buka atau seret dan letakkan file `.safetensors` dari perangkat untuk melihat tensor di dalamnya. Anda dapat memeriksa checkpoint, adaptor LoRA, atau satu bagian dari model yang dibagi menjadi beberapa file. Gunakan file contoh untuk mencoba penampil. Browser membaca penanda panjang dan header JSON, sehingga file berukuran beberapa gigabita bisa diperiksa tanpa memuat bobot model ke memori atau mengunggahnya.

## Temukan nama, bentuk, dan tipe data tensor

Cari nama lapisan atau parameter, misalnya `encoder` atau `weight`. Setiap baris menampilkan bentuk yang tercatat, tipe data, dan jumlah byte yang dipakai tensor tersebut. Misalnya, `[768, 768]` menunjukkan sebuah matriks, `F16` berarti bilangan titik mengambang 16 bit, dan `BF16` berarti bfloat16. Gunakan informasi ini untuk membandingkan lapisan atau memeriksa apakah nama dan dimensi tensor di dalam checkpoint sesuai harapan.

## Baca metadata checkpoint dan adaptor LoRA

Safetensors dapat menyimpan bidang teks khusus di header file. Bergantung pada alat yang mengekspor file, bidang ini dapat mencatat pengaturan pelatihan, pustaka yang menulis file, atau format bobot. Salin metadata sebagai JSON untuk disimpan bersama catatan Anda. Buka setiap bagian model secara terpisah untuk melihat tensor dan bidangnya.
