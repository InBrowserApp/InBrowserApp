## Tukar JSON kepada dict atau list Python

Tampal objek atau tatasusunan JSON, atau buka fail JSON UTF-8. Penukar berjalan secara setempat dalam pelayar anda. Salin ungkapan ke dalam notebook, fixture ujian atau skrip. Muat turun menghasilkan `data.py` dengan nilai yang sama ditetapkan kepada pemboleh ubah `data`. Semak kandungan sebelum berkongsi fail kerana ia mengandungi data asal.

Contohnya, `{"id":"007","active":true,"tags":[null,"false"]}` menjadi kamus Python berikut.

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

Objek JSON menjadi kamus dan tatasusunan menjadi list. Penukar mengekalkan susunan kunci, objek kosong dan list kosong. `true`, `false` dan `null` ditukar kepada `True`, `False` dan `None` hanya apabila nilainya berada di luar rentetan. Kunci seperti `"12"` kekal sebagai rentetan.

## Bila hendak menggunakan json.loads

Untuk respons API yang berubah semasa pelaksanaan, gunakan `json.loads(text)` selepas `import json`. Untuk fail yang terbuka, gunakan `json.load(file)`. Literal Python berguna untuk contoh tetap yang boleh diedit tanpa menghuraikan JSON setiap kali. Untuk model bertipe dan pengesahan, gunakan [JSON kepada Pydantic](../json-to-pydantic/).

## Nombor besar dan input tidak sah

Digit integer disalin secara langsung. ID seperti `9007199254740993` mengekalkan nilai tepatnya. Penukar mengehadkan literal integer kepada 4,300 digit untuk sepadan dengan had penukaran perpuluhan lalai Python. Nombor dengan titik perpuluhan atau eksponen menjadi nombor titik terapung Python dan mungkin dibundarkan. Letakkan pengecam yang bermula dengan sifar dalam tanda petikan.

Kunci objek pendua ditolak untuk mengelakkan kehilangan nilai. Buang komen dan koma di hujung, serta gunakan tanda petikan berganda di sekeliling kunci. Anda boleh memeriksa input yang salah format dalam [Baiki JSON](../json-repair/). Penukar menerima sehingga 256 KiB, 32 aras bekas bersarang dan sejumlah 20,000 ahli objek serta unsur tatasusunan.
