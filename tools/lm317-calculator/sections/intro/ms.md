## Perintang manakah yang menentukan voltan keluaran LM317?

Pengatur voltan LM317 mengekalkan beza voltan kira-kira 1.25 V antara OUT dengan ADJ. Sambungkan R1 dari OUT ke ADJ dan R2 dari ADJ ke bumi. Arus yang melalui R1 ialah `1.25 / R1` ampere. Arus kecil dari pin pelarasan turut mengalir melalui R2. Semakin besar nilai R2, semakin ketara kenaikan voltan akibat arus ini.

- Untuk menyemak sepasang perintang, gunakan `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- Untuk memilih R2 bagi voltan sasaran, gunakan `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

Gunakan ohm dan ampere dalam formula. Kalkulator menerima arus dalam mikroampere, jadi 50 µA bersamaan dengan 0.00005 A. Jika voltan sasaran ialah 1.25 V, nilai R2 ialah sifar dan ADJ disambungkan terus ke bumi.

## Sejauh mana voltan keluaran boleh menghampiri 5 V?

Jika R1 bernilai 240 Ω dan arus pelarasan pada nilai lazimnya, iaitu 50 µA, sasaran 5 V memerlukan rintangan kira-kira **713.15 Ω**. Nilai E24 terdekat ialah 680 Ω dan voltan keluarannya **4.82567 V**. Jika dua nilai sama dekat dengan sasaran, kalkulator memilih rintangan yang lebih rendah. Untuk hasil yang lebih hampir, cuba [kalkulator gabungan perintang](../resistor-combination-calculator/) dan semak pasangan perintang yang diperoleh di sini.

Jika R2 bernilai 720 Ω dan anda memasukkan 0 µA, formula ringkas memberikan 5 V. Pada 50 µA, perintang yang sama menghasilkan **5.036 V**. Semua ini ialah nilai nominal. Voltan rujukan, arus pelarasan dan toleransi perintang mempengaruhi voltan keluaran yang diukur.

## Mengapa voltan yang diukur mungkin berbeza?

Menurut [helaian data LM317 daripada TI](https://www.ti.com/lit/ds/symlink/lm317.pdf), arus beban minimum yang diperlukan boleh mencapai 10 mA apabila beza voltan antara masukan dengan keluaran ialah 40 V. Jika R1 bernilai 240 Ω, hanya kira-kira 5.21 mA mengalir melalui R1. Jika beban tambahan tidak mencukupi, voltan keluaran boleh melebihi anggaran.

Untuk mengekalkan voltan keluaran yang stabil, voltan masukan mungkin perlu sehingga 3 V lebih tinggi daripada voltan keluaran. Semak beza voltan antara masukan dengan keluaran, arus beban dan had kuasa peranti anda. Kuasa yang dilesapkan sebagai haba oleh pengatur voltan lebih kurang sama dengan susutan voltan didarab dengan arus beban. Gunakan [kalkulator sinki haba](../heat-sink-calculator/) untuk menganggarkan suhu simpang.
