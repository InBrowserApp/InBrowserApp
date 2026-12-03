## Bandingkan warna Lab sasaran dengan ukuran

Gunakan kalkulator Delta E 2000 ini untuk menyemak ukuran warna bagi cetakan pruf, sampel pembungkusan atau kelompok pengeluaran sekali gus. Buka CSV atau tampal baris daripada hamparan. Setiap baris memadankan satu sasaran dengan satu sampel yang diukur. Kedua-dua set nilai CIELAB hendaklah diperoleh dalam keadaan pengukuran yang sama, termasuk sumber cahaya piawai dan pemerhati piawai.

Pilih **Cuba contoh** untuk melihat format. Lajur yang diperlukan ialah `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` dan `measured_b`. Jika perlu, isi lajur `sample` dengan nama atau pengecam sampel. Lajur boleh disusun dalam apa-apa turutan.

## Semak sampel mengikut had toleransi

CIEDE2000 menggabungkan perubahan kecerahan, kroma dan rona menjadi satu nilai beza warna, ditulis sebagai ΔE00. Nilai sifar bermaksud koordinat Lab yang dimasukkan sepadan. Gunakan toleransi yang dipersetujui untuk kerja anda. Contohnya, pasangan biru dalam data contoh mempunyai ΔE00 2.0425. Pasangan ini perlu disemak jika toleransi ialah 2 dan masih dalam had jika toleransi ialah 2.1. Semakan menggunakan nilai sebelum dibundarkan. Sampel yang nilainya sama dengan ambang masih dalam had toleransi.

Hidupkan **Papar baris yang perlu disemak** untuk mencari sampel yang melebihi toleransi dan baris dengan nilai yang perlu dibetulkan. Beza warna tidak dikira jika koordinat Lab tiada atau tidak boleh dibaca.

## Muat turun laporan beza warna

Fail CSV hasil menyertakan semua sampel, kedua-dua set nilai Lab, toleransi, hasil ΔE00 dan statusnya. Penapis hanya mengubah baris yang dipaparkan pada skrin. Fail CSV yang dimuat turun sentiasa merangkumi semua sampel supaya anda boleh berkongsi dengan pembekal atau menyimpannya bersama rekod pengukuran. Data diproses dalam pelayar anda.

[Nota pelaksanaan dan data ujian oleh Sharma, Wu dan Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
