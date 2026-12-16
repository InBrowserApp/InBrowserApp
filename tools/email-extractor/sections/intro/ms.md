## Cara mengekstrak alamat e-mel daripada teks

Tampal baris penerima mesej, nota mesyuarat atau sel daripada hamparan. Senarai dikemas kini semasa anda menaip. Nama, kurungan sudut dan tanda baca di sekelilingnya diketepikan. Salin alamat atau muat turun fail teks biasa dengan satu alamat setiap baris.

Contohnya, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` mengandungi tiga padanan. Apabila **Buang pendua** dihidupkan, senarai mengandungi dua alamat mengikut susunan asal.

- `Ana@example.org`
- `sam+team@events.example.com`

## Alamat manakah dianggap pendua?

Nama domain tidak membezakan huruf besar dan kecil, jadi ejaan pertama `Ana@example.org` dikekalkan. Bahagian sebelum tanda @ boleh membezakan huruf besar dan kecil. Pengekstrak mengekalkan `Ana@example.org`, `ana@example.org` dan `Ana+work@example.org` secara berasingan. Ia tidak menggunakan peraturan khusus penyedia bagi titik atau tag tambah. Matikan pembuangan pendua untuk mengekalkan setiap kemunculan.

## Apakah yang dikenal pasti oleh pengekstrak?

Ia mencari alamat e-mel ASCII lazim dengan domain bertitik, termasuk subdomain dan tag tambah. Bahagian setempat dalam tanda petikan, alamat bukan ASCII dan bentuk terselindung seperti `name [at] example.com` di luar skopnya. Semak senarai sebelum digunakan, terutamanya jika sumber mengandungi kod atau URL.

Teks kekal dalam pelayar anda. Alat ini tidak membuka pautan atau menghubungi pelayan mel. Menemui alamat tidak membuktikan peti mel itu wujud. Gunakan [Pengesah E-mel](/ms/tools/email-validator/) untuk menyemak sintaks satu alamat.
