## Berapa poin kenaikan atau penurunan rating Elo Anda?

Masukkan rating kedua pemain sebelum pertandingan dan pilih faktor K masing-masing. Lihat baris untuk kemenangan A, remis, atau kemenangan B. Setiap sel menampilkan rating baru dan perubahan poin. Tukar posisi pemain untuk melihat pertandingan yang sama dari sisi lawan.

Misalnya, jika rating A adalah 1600 dan rating B adalah 1400, skor harapan A sekitar **75,97%**. Dengan faktor K sebesar 20 untuk keduanya, A mendapat **4,81** poin jika menang, kehilangan **5,19** poin jika remis, atau kehilangan **15,19** poin jika kalah. Jika faktor K sama, perubahan rating B sama besar tetapi berlawanan arah.

## Skor harapan dan rumus Elo

Jika A dan B mewakili rating kedua pemain, skor harapan A adalah `E = 1 / (1 + 10^((B − A) / 400))`. Skor harapan lawannya adalah `1 − E`. Jika rating keduanya sama, skor harapan masing-masing adalah setengah poin. Jika pertandingan bisa berakhir remis, skor harapan mencakup peluang menang ditambah setengah peluang remis. Jadi, peluang menang tidak bisa ditentukan hanya dari skor harapan.

Skor aktual (score) bernilai 1 jika menang, 0,5 jika remis, dan 0 jika kalah. Hitung perubahan rating dengan `K × (score − E)`, lalu tambahkan hasilnya ke rating awal. Makin besar K, makin besar perubahan rating untuk hasil yang sama. Jika faktor K berbeda, jumlah poin yang diperoleh dan yang hilang bisa berbeda.

## Faktor K mana yang sebaiknya digunakan?

Gunakan nilai yang ditetapkan klub atau penyelenggara kompetisi. Contoh ini menggunakan 20. Kalkulator memakai skala 400 poin tanpa membatasi selisih rating. Setelah perhitungan selesai, nilai yang ditampilkan dibulatkan hingga dua angka di belakang koma. Perubahan yang sangat kecil bisa dibulatkan menjadi nol.

Rating catur resmi bisa menggunakan tabel skor, batas maksimum, dan pembaruan berdasarkan hasil selama satu periode penilaian. Beberapa platform daring menggunakan Glicko atau sistem lain. Untuk acara klub, Anda juga bisa membuat [jadwal turnamen](../tournament-bracket-scheduler/) dan menggunakan [jam catur](../online-chess-clock/).
