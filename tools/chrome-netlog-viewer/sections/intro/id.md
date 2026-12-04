## Ekspor NetLog Chrome

Buka `chrome://net-export` di Chrome, pilih **Start Logging to Disk**, lalu ulangi masalah jaringan. Hentikan pencatatan untuk menyelesaikan file JSON. Buka file tersebut di sini, atau coba contoh untuk melihat kesalahan DNS, koneksi yang ditolak, dan kesalahan HTTP. Penampil membaca ekspor di browser Anda.

## Temukan kegagalan DNS, koneksi, dan permintaan

Chrome mengelompokkan peristiwa terkait dalam satu sumber. Filter **Sumber** berdasarkan **Permintaan**, **DNS**, atau **Koneksi**, lalu cari URL, host, atau nama kesalahan. Aktifkan **Hanya kegagalan** untuk menemukan sumber dengan kesalahan jaringan Chrome atau respons HTTP berstatus 4xx atau 5xx. Nama kesalahan Chrome diambil dari ekspor jika tersedia.

## Telusuri peristiwa dalam sumber

Buka sumber untuk membaca peristiwanya sesuai urutan pencatatan. Waktu ditampilkan dalam milidetik sejak awal log. Buka **Parameter** untuk memeriksa kolom yang tercatat, atau ikuti sumber terkait jika Chrome mencatat tautannya. Penampil menerima ekspor JSON NetLog lengkap hingga 100 MiB. Mode pencatatan default Chrome cukup untuk sebagian besar pemeriksaan DNS dan koneksi.
