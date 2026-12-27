## Cara mengubah kecepatan rana tanpa menggelapkan foto

Mulailah dengan foto yang terlihat tepat. Pada f/8, 1/125 s dan ISO 100, pelari mungkin tampak kabur. Pilih ISO untuk dihitung, pertahankan f/8 dan atur rana baru ke 1/500 s. Eksposur lebih singkat memasukkan seperempat cahaya. Menaikkan ISO ke 400 mengembalikan kecerahan serupa tetapi noise mungkin lebih terlihat.

Pilihan lain adalah mempertahankan ISO 100 dan membuka lensa ke f/4. Ini memasukkan empat kali cahaya per detik dan mengurangi kedalaman bidang. Coba [simulator kedalaman bidang](../depth-of-field-simulator/) untuk melihat bagian adegan yang tetap tajam.

## Cara menghitung eksposur setara

Untuk adegan tetap, kalkulator mempertahankan `t × ISO / N²` konstan. Di sini `t` adalah waktu rana dalam detik dan `N` adalah angka-f. ISO mengubah cara kamera merender cahaya yang ditangkap. ISO tidak menambah cahaya yang mencapai sensor.

Nilai eksposur acuan yang dinormalisasi ke ISO 100 adalah `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Perubahan satu stop menggandakan atau membagi dua kecerahan.

## Mengapa pengaturan terdekat berbeda?

Dial kamera memakai label yang dibulatkan seperti f/5,6. Kalkulator menggunakan angka yang ditampilkan lalu memilih pengaturan umum terdekat dengan membandingkan stop. Selisih positif berarti foto lebih terang dan negatif lebih gelap. Kamera dan lensa Anda mungkin menawarkan rentang lebih kecil.

Pertahankan pencahayaan dan filter. Untuk eksposur panjang dengan filter densitas netral baru, gunakan [kalkulator filter ND](../nd-filter-calculator/).
