## Berapa banyak mata Elo anda boleh naik atau turun?

Masukkan penarafan kedua-dua pemain sebelum permainan dan pilih faktor K bagi setiap pemain. Lihat baris untuk kemenangan A, keputusan seri atau kemenangan B. Setiap sel menunjukkan penarafan baharu dan perubahan mata. Tukar kedudukan pemain untuk melihat perlawanan yang sama dari sudut pihak lawan.

Contohnya, jika penarafan A ialah 1600 dan penarafan B ialah 1400, skor jangkaan A ialah kira-kira **75.97%**. Dengan faktor K sebanyak 20 bagi kedua-duanya, A memperoleh **4.81** mata jika menang, kehilangan **5.19** mata jika seri atau kehilangan **15.19** mata jika kalah. Apabila faktor K sama, penarafan B berubah dengan jumlah mata yang sama tetapi dalam arah bertentangan.

## Skor jangkaan dan formula Elo

Jika A dan B mewakili penarafan kedua-dua pemain, skor jangkaan A ialah `E = 1 / (1 + 10^((B − A) / 400))`. Skor jangkaan pihak lawan ialah `1 − E`. Jika penarafan sama, skor jangkaan setiap pemain ialah setengah mata. Jika permainan boleh berakhir dengan keputusan seri, skor jangkaan merangkumi kebarangkalian menang ditambah separuh daripada kebarangkalian seri. Oleh itu, skor ini sahaja tidak cukup untuk menentukan kebarangkalian menang.

Skor sebenar (score) ialah 1 jika menang, 0.5 jika seri dan 0 jika kalah. Kira perubahan penarafan dengan formula `K × (score − E)` dan tambahkannya pada penarafan awal. Semakin tinggi nilai K, semakin besar perubahan penarafan bagi keputusan yang sama. Jika faktor K berbeza, jumlah mata yang diperoleh dan yang hilang juga boleh berbeza.

## Faktor K manakah yang patut digunakan?

Gunakan nilai yang ditetapkan oleh kelab atau penganjur pertandingan. Contoh ini menggunakan nilai 20. Kalkulator menggunakan skala 400 mata tanpa mengehadkan perbezaan penarafan. Selepas pengiraan, nilai yang dipaparkan dibundarkan kepada dua tempat perpuluhan. Perubahan yang sangat kecil mungkin dibundarkan kepada sifar.

Penarafan catur rasmi boleh menggunakan jadual pemarkahan, had maksimum dan kemas kini berdasarkan keputusan sepanjang tempoh penarafan. Sesetengah platform dalam talian menggunakan Glicko atau sistem lain. Untuk acara kelab, anda juga boleh menyediakan [jadual kejohanan](../tournament-bracket-scheduler/) dan menggunakan [jam catur](../online-chess-clock/).
