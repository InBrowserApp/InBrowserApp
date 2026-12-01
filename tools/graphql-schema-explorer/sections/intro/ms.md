## Buka skema GraphQL

Tampal takrifan GraphQL dalam Schema Definition Language (SDL), buka fail skema atau import hasil introspeksi GraphQL dalam format JSON. Pilih **Terokai skema** untuk melihat jenis dan arahan tersuai. Anda boleh menyemak skema yang telah disimpan walaupun API tidak dapat dicapai daripada pelayar.

## Ikuti medan ke jenisnya

Pilih **Guna sampel** dan buka akar kueri. Cari medan `book`, semak argumen wajib `id: ID!` dan pilih `Book` untuk melihat medan yang boleh diminta. Tanda `!` di hujung menunjukkan jenis yang tidak membenarkan nilai null. Kurungan siku menandakan senarai. Dalam `[Book!]!`, kedua-dua tanda seru menunjukkan bahawa senarai dan setiap elemennya tidak boleh bernilai null.

## Baca hasil introspeksi dalam JSON

Buka hasil introspeksi yang telah anda simpan daripada klien GraphQL. Peneroka menerima objek JSON dengan `__schema` atau respons dengan `data.__schema`. Kueri GraphQL biasa mengembalikan rekod. Gunakan ciri eksport skema pada klien atau jalankan kueri introspeksi untuk mendapatkan fail yang menerangkan API.
