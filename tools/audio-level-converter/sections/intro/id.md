## Cara mengonversi dBu dan dBV ke volt

Bandingkan level keluaran antarmuka audio dengan spesifikasi masukan mixer atau amplifier. Masukkan level dalam satuan asal atau ubah tegangan RMS untuk menghitung dari pembacaan meter.

Kedua skala menyatakan rasio tegangan. Konverter memakai acuan bulat yang umum: **0,775 V RMS untuk 0 dBu** dan **1 V RMS untuk 0 dBV**. Beberapa spesifikasi memakai acuan historis sekitar 0,7746 V untuk dBu sehingga digit terakhir dapat berbeda.

- Dari dBu: `V RMS = 0.775 × 10^(dBu / 20)`.
- Dari dBV: `V RMS = 10^(dBV / 20)`.
- Dari tegangan: `level = 20 × log₁₀(V RMS / reference)`. Nol volt tidak memiliki level desibel terbatas.

## Apa perbedaan +4 dBu dan −10 dBV?

Level saluran nominal profesional **+4 dBu** sekitar **1,228 V RMS**. Level konsumen umum **−10 dBV** sekitar **0,316 V RMS**. Selisihnya sekitar **11,79 dB** karena tegangan acuannya berbeda. Periksa level masukan maksimum secara terpisah saat menilai clipping.

## Membaca gelombang sinus pada osiloskop

Untuk gelombang sinus berpusat pada nol, tegangan puncak adalah RMS dikali `√2` dan puncak-ke-puncak dua kali puncak. Gelombang **2 Vpp** memiliki puncak **1 V** dan RMS sekitar **0,707 V**. Musik dan bentuk gelombang lain dapat memiliki rasio puncak terhadap RMS berbeda.

Pembacaan digital dBFS memerlukan kalibrasi antarmuka untuk menghasilkan tegangan analog. Tekanan suara dB SPL juga bergantung pada transduser. Untuk daya pada beban resistif gunakan [kalkulator hukum Ohm](/id/tools/ohms-law-calculator/) dengan tegangan RMS dan resistansi. Untuk headphone gunakan [kalkulator daya headphone](/id/tools/headphone-power-calculator/).
