## Berapa daya dipantulkan pada VSWR 2:1?

Pilih VSWR dan masukkan 2. Sekitar 11,11% daya datang dipantulkan. Dari 100 W yang mencapai port antena, sekitar 11,11 W kembali dan 88,89 W diterima. Mismatch loss sekitar 0,512 dB. Sebagian daya diterima dapat menjadi panas sehingga angka ini saja tidak menentukan daya terpancar.

## Return loss dan S11 bertanda berlawanan

Network analyzer yang menampilkan magnitudo log S11 menunjukkan −20 dB saat lembar data dapat menyebut return loss 20 dB. Pilih pembacaan yang Anda miliki dan pertahankan tandanya. Keduanya menghasilkan magnitudo koefisien refleksi 0,1, VSWR sekitar 1,22:1 dan hanya 1% daya pantul. Return loss lebih tinggi berarti refleksi lebih kecil.

## Konversi antara pengukuran RF

Untuk port pasif dengan impedansi acuan nyata, `r = |Γ|` adalah amplitudo tegangan pantul dibagi amplitudo datang. Fraksi daya pantul adalah `r²` dan rasio gelombang berdiri tegangan adalah `(1 + r) / (1 − r)`. Return loss adalah `−20 log₁₀(r)` dB dan mismatch loss adalah `−10 log₁₀(1 − r²)` dB.

Pencocokan sempurna memberi VSWR 1:1 dan return loss tak hingga. Pada refleksi total VSWR tak hingga dan return loss nol. Gunakan daya pantul 0% atau 100% untuk memeriksa batas. Bandingkan pengukuran pada frekuensi dan bidang acuan sama. Saluran umpan yang rugi dapat menyembunyikan pencocokan antena yang buruk. Saat [menyetel dipol](/id/tools/dipole-antenna-length-calculator/), VSWR rendah saja tidak membuktikan resonansi atau menunjukkan tanda [reaktansi](/id/tools/reactance-calculator/).
