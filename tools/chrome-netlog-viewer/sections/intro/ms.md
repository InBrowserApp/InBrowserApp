## Eksport NetLog Chrome

Buka `chrome://net-export` dalam Chrome, pilih **Start Logging to Disk**, kemudian ulangi masalah rangkaian. Hentikan pengelogan untuk melengkapkan fail JSON. Buka fail itu di sini, atau cuba contoh untuk melihat ralat DNS, sambungan yang ditolak dan ralat HTTP. Pemapar membaca eksport dalam pelayar anda.

## Cari kegagalan DNS, sambungan dan permintaan

Chrome mengaitkan peristiwa berkaitan dengan sumber yang sama. Tapis **Sumber** mengikut **Permintaan**, **DNS** atau **Sambungan**, dan cari URL, hos atau nama ralat. Hidupkan **Kegagalan sahaja** untuk mencari sumber yang mempunyai ralat rangkaian Chrome atau respons HTTP dengan status 4xx atau 5xx. Nama ralat Chrome diambil daripada eksport apabila tersedia.

## Ikuti peristiwa dalam sumber

Buka sumber untuk membaca peristiwanya mengikut urutan rakaman. Masa dipaparkan dalam milisaat dari permulaan log. Kembangkan **Parameter** untuk memeriksa medan yang direkodkan, atau ikuti sumber berkaitan apabila Chrome merekodkan pautan. Pemapar menerima eksport JSON NetLog lengkap sehingga 100 MiB. Mod pengelogan lalai Chrome mencukupi untuk kebanyakan semakan DNS dan sambungan.
