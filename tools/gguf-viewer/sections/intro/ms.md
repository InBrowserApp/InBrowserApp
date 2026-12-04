## Cara membuka fail GGUF dalam talian

Pilih fail `.gguf` pada peranti anda, seret dan lepaskannya ke pemapar, atau cuba contoh. Pemapar membaca pengepala GGUF v2 dan v3 serta menunjukkan seni bina yang diisytiharkan, jenis fail dan bilangan unsur tensor. Pemapar membaca bahagian kecil fail dalam pelayar anda, jadi model boleh diperiksa tanpa memuatkan pemberatnya ke dalam memori.

## Semak pengkuantuman dan bentuk tensor

Cari tensor mengikut nama dalam tab **Tensor**. Setiap baris menunjukkan dimensi dalam tertib GGUF dan jenis GGML tensor, seperti `F16`, `Q4_K` atau `Q8_0`. Jenis fail menerangkan gabungan jenis pengkuantuman yang diisytiharkan untuk model. Setiap tensor boleh menggunakan jenis yang berbeza. Jika model dipecahkan kepada beberapa fail, setiap fail memaparkan tensor dan bilangan unsur untuk pecahan tersebut.

## Semak metadata GGUF

Gunakan tab **Metadata** untuk mencari kunci seperti `general.architecture`, panjang konteks atau tetapan pemecah teks kepada token (tokenizer). Tatasusunan metadata yang besar, termasuk kosa kata model, dipaparkan dengan bilangan unsur dan pratonton ringkas. Gunakan jadual tensor dan metadata untuk menyemak model sebelum membukanya dalam persekitaran masa jalan seperti llama.cpp atau Ollama.

[Spesifikasi format GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Panduan GGUF Hugging Face](https://huggingface.co/docs/hub/gguf)
