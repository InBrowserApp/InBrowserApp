## Cara menggabungkan fail CSV dengan satu pengepala

Pilih dua atau lebih fail CSV atau TSV, atau letakkan semuanya sekali gus. Baris pertama setiap fail membekalkan nama lajur. Pratonton menunjukkan cara data dijajarkan. Gunakan anak panah untuk mengubah urutan fail, kemudian pilih **Muat turun CSV gabungan**. Baris dalam setiap fail kekal dalam urutan asal, termasuk pendua.

## Bagaimana jika urutan lajur berbeza?

Cuba laporan bulanan. Januari mempunyai `Order ID,Item,Units`. Februari mempunyai `Item,Order ID,Region`. Fail gabungan mempunyai empat lajur mengikut urutan `Order ID,Item,Units,Region`. Nombor pesanan Februari berada di bawah `Order ID`, walaupun lajur itu berpindah. Ruang wilayah Januari dan unit Februari kekal kosong.

Lajur muncul mengikut urutan pertama kali ditemui. Ruang di sekeliling tajuk diabaikan, tetapi `SKU` dan `sku` ialah lajur berasingan. Namakan semula tajuk kosong atau berulang dalam [Editor CSV](../csv-editor/) sebelum menggabungkan fail. Untuk mengenal pasti laporan asal sesuatu baris, pilih **Sertakan nama fail sumber dalam setiap baris**. Lajur baharu bernama `source_file` ditambah, dengan akhiran angka jika nama itu sudah digunakan.

## Tambah baris atau padankan rekod mengikut ID?

Tambah baris apabila setiap fail mengandungi kumpulan lain bagi jenis rekod yang sama, seperti pesanan daripada bulan berbeza. Jika pesanan berada dalam satu fail dan butiran pelanggan dalam fail lain, gunakan [Gabungkan fail CSV mengikut lajur](../join-csv-files/) untuk memadankannya mengikut ID pelanggan. Untuk membahagikan fail gabungan kepada fail import yang lebih kecil, gunakan [Pemecah CSV](../csv-splitter/).

## Format CSV manakah yang disokong?

Gunakan UTF-8 atau UTF-16 dengan tanda susunan bait. Alat ini mengesan pemisah biasa termasuk koma, koma bertitik, tab dan garis menegak. Jika koma perpuluhan mengganggu pengesanan, letakkan `sep=;` pada baris tersendiri di atas pengepala untuk menetapkan koma bertitik sebagai pemisah. Pemisah baris dalam tanda petikan dikekalkan dalam sel dan baris kosong dilangkau. Fail muat turun ialah fail UTF-8 yang dipisahkan dengan koma dan mempunyai tanda susunan bait. Nilai seperti `00123` mengekalkan sifarnya dalam CSV. Import lajur itu sebagai teks supaya sifar kekal kelihatan dalam hamparan.

Gabungan dilakukan dalam pelayar anda. Nilai sel dikekalkan, termasuk teks yang mungkin dijalankan sebagai formula oleh hamparan. Semak fail daripada sumber yang tidak dikenali sebelum membuka hasil dalam hamparan.
