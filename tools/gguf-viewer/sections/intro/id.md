## Cara membuka file GGUF secara online

Pilih atau letakkan file `.gguf` lokal, atau coba contoh. Penampil membaca header GGUF v2 dan v3 serta menampilkan arsitektur, jenis file, dan jumlah elemen tensor yang dinyatakan. Penampil hanya membaca sebagian kecil file di browser sehingga model dapat diperiksa tanpa memuat bobotnya ke memori.

## Periksa kuantisasi dan bentuk tensor

Cari berdasarkan nama pada tab Tensor. Setiap baris menampilkan dimensi dalam urutan GGUF dan tipe GGML tensor, seperti `F16`, `Q4_K`, atau `Q8_0`. Jenis file menjelaskan kombinasi kuantisasi yang dinyatakan model. Masing-masing tensor dapat menggunakan tipe berbeda. Untuk model yang terbagi, setiap file menampilkan tensor dan jumlah elemen pada shard tersebut.

## Telusuri metadata GGUF

Gunakan tab Metadata untuk mencari kunci seperti `general.architecture`, panjang konteks, atau pengaturan tokenizer. Array metadata yang besar, termasuk kosakata, menampilkan jumlah elemen dan pratinjau singkat. Gunakan tabel tensor dan metadata untuk memeriksa model sebelum membukanya di runtime seperti llama.cpp atau Ollama.

[Spesifikasi format GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Panduan GGUF Hugging Face](https://huggingface.co/docs/hub/gguf)
