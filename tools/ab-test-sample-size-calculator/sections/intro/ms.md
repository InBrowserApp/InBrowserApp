## Berapa ramai pelawat diperlukan untuk ujian A/B?

Gunakan kadar penukaran terkini untuk A. Untuk B, masukkan kadar yang mewakili perubahan terkecil yang berbaloi dikesan. Jika 10% pelawat mendaftar dan peningkatan relatif 20% akan mewajarkan pelancaran, masukkan 10 dan 12. Kesan minimum yang boleh dikesan (MDE) ialah **2 mata peratusan**. Sasaran yang lebih rendah juga boleh digunakan.

Dengan aras keertian 5% dan kuasa 80%, contoh ini memerlukan kira-kira **3,841 pelawat setiap varian**, atau 7,682 orang keseluruhannya. Jika kedua-dua varian menerima sejumlah 1,000 pelawat baharu yang layak sehari, peruntukkan sekurang-kurangnya 8 hari untuk merekrut. Kira setiap pelawat sekali sahaja. Kosongkan trafik harian jika hanya saiz sampel diperlukan.

## Maksud kuasa dan keertian

Dengan kuasa 80%, kira-kira 80 daripada 100 ujian yang setanding akan mengesan perbezaan jika kadar sebenar sepadan dengan kedua-dua input. Aras keertian 5% bermaksud kira-kira 5 hasil positif palsu dalam 100 ujian apabila kadarnya sama. Meningkatkan kuasa, menurunkan aras keertian atau mengesan perubahan yang lebih kecil memerlukan lebih banyak trafik.

Anggaran ini mengandaikan satu hasil perduaan bagi setiap pelawat bebas, pembahagian rawak dalam perkadaran sama dan saiz sampel tetap. Berikan masa untuk pelawat membuat penukaran selepas menyertai ujian dan pertimbangkan corak trafik mingguan. Memeriksa hasil berulang kali dan berhenti pada nilai p kecil yang pertama meningkatkan kadar positif palsu. Selepas mengumpulkan bilangan pemerhatian yang dirancang, gunakan [kalkulator keertian ujian A/B](../ab-test-significance-calculator/).

## Formula saiz sampel untuk dua perkadaran

Katakan `a` dan `b` ialah dua kadar sebagai perkadaran dan `m = (a + b) / 2`. Bagi setiap varian, bundarkan ungkapan berikut ke atas kepada bilangan pelawat bulat.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Kuantil normal piawai diambil pada `1 − α/2` untuk z₁ dan pada kuasa yang dikehendaki untuk z₂. Penghampiran normal dua hala ini tidak menggunakan pembetulan kesinambungan. Jika mana-mana kumpulan dijangka mempunyai kurang daripada 10 penukaran atau bukan penukaran, anggaran tidak dipaparkan. Untuk ketepatan satu perkadaran tinjauan, gunakan [kalkulator saiz sampel tinjauan](../survey-sample-size-calculator/).
