## Cara menjumlahkan desibel

Dua kipas bebas yang masing-masing menghasilkan 60 dB di meja anda memberikan kira-kira **63.01 dB** bersama. Sepuluh kipas sedemikian memberikan 70 dB. Desibel menggunakan skala logaritma, jadi menggandakan tenaga bunyi menambah kira-kira 3 dB. Ini tidak bermaksud bunyi kedengaran dua kali lebih kuat.

Masukkan aras setiap sumber secara bersendirian pada kedudukan mendengar yang sama. Tambah baris untuk sumber lain. Kalkulator menukar setiap aras kepada nisbah linear, menjumlahkan nisbah dan menukarnya semula kepada desibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Sumber lebih perlahan mungkin memberi sedikit kesan. Gabungan 70 dB dan 60 dB menghasilkan kira-kira 70.41 dB, hanya 0.41 dB melebihi sumber lebih kuat.

## Cara menolak hingar latar

Ukur jumlah apabila peralatan beroperasi, kemudian matikannya dan ukur latar tanpa mengalihkan meter. Bagi jumlah 65 dB dan latar 60 dB, perbezaannya 5 dB, tetapi peralatan sahaja menyumbang kira-kira **63.35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Jumlah mesti melebihi latar. Jurang kurang daripada 3 dB menjadikan anggaran sensitif kepada ralat ukuran. Cuba lagi apabila bilik lebih senyap.

## Bacaan mana boleh digabungkan?

Gunakan sumber bebas yang serentak dengan rujukan, pemberatan frekuensi dan masa pemurataan yang sama. Contohnya gunakan dB(A) untuk semua bacaan dan tafsir hasil dalam dB(A). Elakkan mencampurkan bacaan berpemberatan A dan C.

Isyarat terkunci fasa boleh menguatkan atau membatalkan satu sama lain. Ukuran dalam tempoh berturutan memerlukan pemurataan masa untuk pengiraan pendedahan. Untuk ukuran bilik, lihat [Kalkulator Masa Gema](/ms/tools/reverberation-time-calculator/) dan [Kalkulator Mod Bilik](/ms/tools/room-mode-calculator/).
