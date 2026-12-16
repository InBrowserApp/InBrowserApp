## Cara mengekstrak alamat email dari teks

Tempel baris penerima pesan, catatan rapat, atau sel dari spreadsheet. Daftar diperbarui saat Anda mengetik. Nama, kurung sudut, dan tanda baca di sekitarnya diabaikan. Salin alamat atau unduh berkas teks biasa dengan satu alamat per baris.

Misalnya, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` berisi tiga kecocokan. Saat **Hapus duplikat** aktif, daftar berisi dua alamat dalam urutan aslinya.

- `Ana@example.org`
- `sam+team@events.example.com`

## Alamat mana yang dianggap duplikat?

Nama domain tidak membedakan huruf besar dan kecil, sehingga penulisan pertama `Ana@example.org` dipertahankan. Bagian sebelum tanda @ dapat membedakan huruf besar dan kecil. Ekstraktor mempertahankan `Ana@example.org`, `ana@example.org`, dan `Ana+work@example.org` secara terpisah. Aturan khusus penyedia untuk titik atau tag plus tidak diterapkan. Matikan penghapusan duplikat untuk mempertahankan setiap kemunculan.

## Apa yang dikenali ekstraktor?

Alat mencari alamat email ASCII umum dengan domain bertitik, termasuk subdomain dan tag plus. Bagian lokal dalam tanda kutip, alamat non-ASCII, dan bentuk tersamar seperti `name [at] example.com` tidak termasuk. Periksa daftar sebelum digunakan, terutama jika sumber berisi kode atau URL.

Teks tetap di browser. Alat tidak membuka tautan atau menghubungi server email. Menemukan alamat tidak membuktikan kotak surat itu ada. Gunakan [Validator Email](/id/tools/email-validator/) untuk memeriksa sintaks satu alamat.
