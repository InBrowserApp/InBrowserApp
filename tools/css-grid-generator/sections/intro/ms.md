## Bina susun atur CSS Grid

Mulakan dengan susun atur halaman, grid kad atau grid kosong. Tetapkan bilangan lajur dan baris, kemudian laraskan jarak antaranya. Di bawah **Saiz trek**, tetapkan lebar atau tinggi bagi setiap trek. Contohnya, bar sisi `12rem` di sebelah lajur kandungan `1fr` memberikan ruang yang tinggal kepada kandungan.

## Letakkan item dengan kawasan grid bernama

Pilih sel kosong dan kemudian sel di sudut bertentangan segi empat tepat. Pilih sel yang sama dua kali untuk menggunakan satu sel. Pilih kawasan sedia ada untuk menamakan semula atau membuangnya. CSS yang dijana menggunakan `grid-template-areas` pada bekas dan `grid-area` pada setiap item. Kawasan bagi setiap nama mesti berbentuk segi empat tepat, jadi kawasan baharu memerlukan selnya sendiri.

## Salin CSS dan HTML ke projek anda

Salin CSS ke helaian gaya dan HTML ke halaman atau komponen anda. Nama kelas yang dijana menghubungkan unsur kepada kawasan masing-masing. Gantikan teks pemegang tempat dengan kandungan anda. Gunakan unit seperti `fr`, `rem` dan `%`, atau trek seperti `minmax(8rem, 1fr)`, supaya susun atur menyesuaikan diri dengan bekasnya.

## Fahami trek dan jarak

Trek ialah ruang yang diambil oleh satu baris atau lajur. Trek `fr` mendapat sebahagian ruang yang tinggal, manakala `auto` boleh menetapkan saiz trek mengikut kandungannya. Jarak menambah ruang antara trek yang bersebelahan. Gunakan padding pada bekas apabila anda memerlukan ruang di sekeliling seluruh grid.
