## Cara memperbaiki JSON tidak valid

Tempel teks atau buka berkas UTF-8, lalu pilih **Perbaiki JSON**. Bandingkan hasil dengan input Anda. Aktifkan **Tampilkan perubahan** untuk melihat tambahan bergaris bawah dan penghapusan dicoret. **Salin JSON** dan **Unduh JSON** selalu menggunakan hasil bersih, bahkan saat perbandingan ditampilkan. Perbaikan berjalan secara lokal di peramban.

## Kesalahan JSON apa yang dapat diperbaiki?

Misalnya, `{name: 'Ada', active: True,}` menjadi `{"name": "Ada", "active": true}`. Alat memberi tanda kutip pada kunci, mengubah tanda kutip tunggal menjadi ganda, mengonversi Boolean, dan menghapus koma terakhir. Alat juga dapat menghapus komentar dan pembatas blok kode Markdown, menyisipkan koma yang hilang, serta menutup beberapa array atau objek yang belum selesai.

Jika respons API terhenti di tengah array, kurung penutup dapat membuatnya valid kembali. Ini tidak dapat memulihkan rekaman yang hilang. Periksa item terakhir terhadap sumber sebelum mengimpor hasil. Jika nomor baris dan kolom ditampilkan, periksa lokasi itu dan nilai sebelumnya dalam teks asli, lalu coba lagi.

## Apakah perbaikan akan mengubah data saya?

JSON valid diteruskan tanpa perubahan. Angka seperti `9007199254740993` mempertahankan digitnya karena alat mengembalikan teks alih-alih menyusunnya ulang dari angka JavaScript. Aplikasi lain dapat membulatkan pengenal besar saat membaca berkas.

Untuk input tidak valid, [jsonrepair](https://github.com/josdejong/jsonrepair) memperkirakan kemungkinan perbaikan. Alat memeriksa apakah hasil dapat diurai sebagai JSON. String juga merupakan JSON valid, dan kunci berulang dapat lolos pemeriksaan ini. Tinjau nilai dan strukturnya sebelum mengandalkannya. Jika suatu sistem memerlukan bidang atau tipe tertentu, validasi hasil terhadap JSON Schema-nya.
