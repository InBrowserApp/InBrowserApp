## Konversi JSON ke dict atau list Python

Tempel objek atau array JSON, atau buka berkas JSON UTF-8. Konverter berjalan secara lokal di browser. Salin ekspresi ke notebook, fixture pengujian, atau skrip. Unduhan membuat `data.py` dengan nilai yang sama ditetapkan ke variabel `data`. Tinjau isinya sebelum membagikan berkas karena berkas tersebut memuat data asli.

Misalnya, `{"id":"007","active":true,"tags":[null,"false"]}` menjadi kamus Python berikut.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Objek JSON menjadi kamus dan array menjadi list. Konverter mempertahankan urutan kunci, objek kosong, dan list kosong. Nilai `true`, `false`, dan `null` hanya diubah menjadi `True`, `False`, dan `None` jika berada di luar string. Kunci seperti `"12"` tetap menjadi string.

## Kapan menggunakan json.loads

Untuk respons API yang berubah saat runtime, gunakan `json.loads(text)` setelah `import json`. Untuk berkas yang terbuka, gunakan `json.load(file)`. Literal Python berguna untuk contoh tetap yang dapat diedit tanpa mem-parsing JSON setiap kali. Untuk model bertipe dan validasi, gunakan [JSON ke Pydantic](../json-to-pydantic/).

## Angka besar dan masukan tidak valid

Digit bilangan bulat disalin langsung. ID seperti `9007199254740993` mempertahankan nilai tepatnya. Konverter membatasi literal bilangan bulat hingga 4.300 digit agar sesuai dengan batas konversi desimal bawaan Python. Angka dengan titik desimal atau eksponen menjadi float Python dan dapat dibulatkan. Apit pengenal yang diawali nol dengan tanda kutip.

Kunci objek duplikat ditolak agar nilai tidak hilang. Hapus komentar dan koma di akhir, lalu apit kunci dengan tanda kutip ganda. Anda dapat memeriksa masukan yang salah format di [Perbaikan JSON](../json-repair/). Konverter menerima hingga 256 KiB, 32 tingkat wadah bersarang, serta total 20.000 anggota objek dan elemen array.
