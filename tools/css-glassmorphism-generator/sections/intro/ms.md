## Bina panel kaca kabur dengan CSS

Pilih warna cerah atau gelap, kemudian laraskan kabur dan kelegapan pada contoh atau foto daripada peranti anda. Untuk kad di atas foto yang banyak perincian, cuba kabur 16 px dan kelegapan warna 60%. Kelegapan yang lebih tinggi menutup lebih banyak latar. Pada 100%, panel menjadi padu dan perubahan kabur tidak kelihatan.

Salin CSS ke dalam helaian gaya dan tambah `class="glass-panel"` pada kad atau bar navigasi. Tetapkan padding dan susun atur dalam gaya anda sendiri. Letakkan foto atau [kecerunan CSS](/ms/tools/css-gradient-generator/) di belakang panel. Imej pratonton kekal dalam pelayar dan tidak disertakan dalam CSS yang disalin.

## Mengapa teks jelas tetapi latar belakang kabur?

Sifat `backdrop-filter` mengubah piksel di belakang panel. Latar separa lutsinar membolehkan piksel itu kelihatan, sementara teks dan ikon panel kekal jelas. Menetapkan `opacity` pada seluruh elemen juga akan memudarkan kandungannya. Untuk mengaburkan imej itu sendiri, gunakan [penjana penapis CSS](/ms/tools/css-filter-generator/).

Warna rata tiada perincian untuk dikaburkan. Jika kesan tidak kelihatan, pastikan panel bertindih dengan latar dan kelegapan atau penapis pada elemen induk tidak mengehadkan kawasan di belakangnya. Kabur ialah kesan visual dan tidak dapat menyembunyikan kandungan sensitif dengan selamat.

## Semak paparan alternatif dan kontras teks

Peraturan bermula dengan latar warna padu. Pelayar yang menyokong penapis latar menggunakan kesan kaca melainkan keutamaan pengurangan ketelusan yang disokong meminta panel padu. Tukar pratonton padu untuk membandingkan kedua-duanya tanpa mengubah kod.

Semak kebolehbacaan pada kawasan paling cerah dan paling gelap, terutamanya jika panel bergerak ketika menatal. Untuk teks biasa, sasarkan nisbah kontras sekurang-kurangnya 4.5:1. Ambil sampel latar yang dipaparkan di belakang teks dan semak dengan [penyemak kontras warna](/ms/tools/color-contrast-checker/).
