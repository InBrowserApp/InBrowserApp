## Jana model Pydantic daripada respons JSON

Tampal objek atau tatasusunan JSON atau buka fail setempat. Namakan model akar, kemudian salin kod atau muat turun `models.py`. Penjana berjalan dalam pelayar dan menyertakan import untuk Python 3.10+ dan Pydantic v2.

Contohnya, namakan model `User` dan masukkan `{"userId":42,"active":true}`. Kelas yang dijana menggunakan atribut Python bernama `user_id` sambil menerima kunci asal melalui alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Dengan Pydantic v2 dipasang, panggil `User.model_validate_json(text)` pada rentetan JSON. Gunakan `user.model_dump(by_alias=True, exclude_unset=True)` pada instance yang terhasil untuk mengekalkan kunci asal dan menggugurkan medan yang tiada.

## Bagaimana tatasusunan, medan tiada dan null dikendalikan?

Tatasusunan peringkat teratas menggunakan `RootModel`. Penjana memeriksa semua item dan menggabungkan medan antara objek. Model bersarang muncul sebelum kelas yang menggunakannya.

Jika setiap objek mengandungi `name` tetapi sesetengah nilai ialah null, medan seperti `name: str | None` masih diperlukan. Jika sesetengah objek menggugurkannya, `name: str | None = None` membolehkannya ditinggalkan. Peraturan ini penting apabila mengesahkan permintaan API dengan FastAPI.

## Apa yang perlu disemak sebelum menggunakan kod?

Tatasusunan kosong, medan yang hanya null dan jenis tidak serasi boleh menghasilkan `Any`. Tarikh dan URL kekal sebagai rentetan. Sampel tidak dapat memberitahu kunci yang dijamin API, nilai yang dibenarkan atau kekangan yang perlu dikuatkuasakan. Semak jenis dan nilai lalai terhadap kontrak API. Untuk penerangan bebas bahasa, cuba [penjana JSON Schema](../json-schema-generator/).
