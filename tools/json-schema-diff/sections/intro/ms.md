## Bandingkan versi JSON Schema sebelum mengubah API

Bandingkan dua versi JSON Schema untuk melihat sifat yang menjadi wajib, jenis yang berubah dan nilai enum yang ditambah atau dialih keluar. Tampal setiap skema atau buka fail JSON setempat. Perbandingan dibuat dalam pelayar anda.

## Baca perbezaan mengikut lokasi

Masukkan versi yang telah diterbitkan di bahagian **Sebelum** dan versi yang dicadangkan di bahagian **Selepas**, kemudian pilih **Bandingkan skema**. **Muatkan contoh** menunjukkan skema respons API yang mewajibkan `name`, menukar jenis `id` daripada `integer` kepada `string` dan menambah `archived` pada enum `status`.

Hasilnya menunjukkan JSON Pointer bagi setiap kata kunci yang berubah. Contohnya, `/properties/id/type` menunjuk kepada pengisytiharan `type` untuk `id`. Gunakan kumpulan untuk menyemak sifat wajib, jenis data atau nilai enum. Anda juga boleh menapis mengikut sebahagian teks penuding. Perubahan turutan sahaja pada senarai nama sifat wajib, nama jenis atau nilai enum tidak menjejaskan hasil perbandingan.

## Semak kesannya pada API anda

Perbandingan meliputi sifat yang diisytiharkan, takrif bernama dalam `$defs` dan `definitions`, serta skema elemen tatasusunan. Perubahan terus pada `$ref` turut dipaparkan. Untuk menyemak perubahan pada kandungan fail rujukan yang berasingan, bandingkan versi fail tersebut secara langsung.

Apabila sesuatu sifat menjadi wajib, semak muatan yang tidak menyertakannya. Apabila nilai enum dialih keluar, semak contoh dan klien yang masih menghantar nilai tersebut. Laporan meliputi kata kunci yang dipaparkan. Gunakan pengesah JSON Schema dengan muatan yang mewakili penggunaan sebenar untuk menyemak kesan keseluruhan skema dan peraturan pengesahannya.
