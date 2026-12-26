## Cara mengira kelajuan pemotongan dan suapan pengilangan

Mulakan dengan kelajuan pemotongan dan suapan setiap gigi yang diberikan oleh pengeluar pemotong untuk bahan dan keadaan pemotongan anda. Masukkan diameter pemotongan efektif dan bilangan gigi yang memotong setiap putaran. Untuk end mill empat mata standard, masukkan 4. Penukaran unit turut menukar nilai input, jadi carta inci boleh digunakan pada mesin CNC metrik.

### Daripada kelajuan pemotongan kepada kelajuan gelendong

Dalam satu putaran, mata pemotong bergerak sejauh `π × diameter`. Bagi diameter dalam mm dan kelajuan pemotongan dalam m/min, gunakan `RPM = 1000 × kelajuan pemotongan / (π × diameter)`. Untuk inci dan kaki permukaan seminit (SFM), gantikan 1000 dengan 12.

Suapan setiap gigi (sering disebut chip load dalam carta pemotong) ialah jarak pergerakan pemotong antara gigi yang memotong berturutan. Darabkan dengan bilangan gigi efektif untuk mendapat suapan setiap putaran, kemudian darabkan dengan kelajuan gelendong untuk mendapat kadar suapan meja dalam mm/min atau inci seminit (IPM).

### Bagaimana jika mesin tidak mencapai sasaran?

Pemotong berdiameter 10 mm pada 120 m/min menghasilkan kira-kira 3819.72 RPM. Bundarkan ke bawah kepada 3819 RPM; dengan empat gigi dan 0.05 mm setiap gigi, hasilnya ialah `3819 × 4 × 0.05 = 763.8 mm/min`.

Jika suapan dihadkan kepada 600 mm/min, gelendong perlu diperlahankan kepada `600 / (4 × 0.05) = 3000 RPM` untuk mengekalkan suapan setiap gigi yang sama. Kelajuan pemotongan sebenar turun kepada kira-kira 94.25 m/min. Jika kelajuan maksimum gelendong lebih rendah, had itu diutamakan.

Pastikan kelajuan yang diperoleh melebihi kelajuan minimum gelendong dan kelajuan pemotongan yang lebih rendah sesuai untuk pemotong serta bahan kerja. Sentuhan jejarian, penipisan serpihan, panjang juluran pemotong dan ketegaran mesin mempengaruhi suapan setiap gigi yang sesuai. Kalkulator ini tidak mengimbangi faktor tersebut.

Untuk pola lubang bulat, gunakan [kalkulator bulatan bolt](/ms/tools/bolt-circle-calculator/) bagi mendapatkan koordinat pusat. Anda juga boleh [mengukur lukisan CAD](/ms/tools/cad-measurement/) sebelum menyediakan kerja.
