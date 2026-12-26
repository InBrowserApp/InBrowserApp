## Cara menukar dBu dan dBV kepada volt

Bandingkan aras output antara muka audio dengan spesifikasi input pengadun atau penguat. Masukkan aras dalam unit asal atau ubah voltan RMS untuk mengira daripada bacaan meter.

Kedua-dua skala menyatakan nisbah voltan. Penukar menggunakan rujukan bundar lazim **0.775 V RMS bagi 0 dBu** dan **1 V RMS bagi 0 dBV**. Sesetengah spesifikasi menggunakan rujukan sejarah kira-kira 0.7746 V bagi dBu, jadi digit akhir boleh berbeza.

- Daripada dBu: `V RMS = 0.775 × 10^(dBu / 20)`.
- Daripada dBV: `V RMS = 10^(dBV / 20)`.
- Daripada voltan: `level = 20 × log₁₀(V RMS / reference)`. Sifar volt tiada aras desibel terhingga.

## Apakah beza +4 dBu dan −10 dBV?

Aras talian nominal profesional **+4 dBu** ialah kira-kira **1.228 V RMS**. Aras pengguna biasa **−10 dBV** kira-kira **0.316 V RMS**. Bezanya kira-kira **11.79 dB** kerana voltan rujukan berbeza. Semak aras input maksimum secara berasingan apabila menilai pemotongan.

## Membaca gelombang sinus pada osiloskop

Untuk gelombang sinus berpusat pada sifar, voltan puncak ialah RMS didarab `√2` dan voltan puncak-ke-puncak dua kali puncak. Gelombang **2 Vpp** mempunyai puncak **1 V** dan RMS kira-kira **0.707 V**. Muzik dan gelombang lain boleh mempunyai nisbah puncak kepada RMS berbeza.

Bacaan digital dBFS memerlukan penentukuran antara muka untuk mendapat voltan analog. Tekanan bunyi dB SPL juga bergantung pada transduser. Untuk kuasa pada beban rintangan gunakan [kalkulator hukum Ohm](/ms/tools/ohms-law-calculator/) dengan voltan RMS dan rintangan. Untuk fon kepala lihat [kalkulator kuasa fon kepala](/ms/tools/headphone-power-calculator/).
