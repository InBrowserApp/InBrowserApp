## Buat model Pydantic dari respons JSON

Tempel objek atau array JSON, atau buka file lokal. Beri nama model akar, lalu salin kode atau unduh `models.py`. Generator berjalan di browser dan menyertakan impor untuk Python 3.10+ dan Pydantic v2.

Misalnya, beri nama model `User` dan masukkan `{"userId":42,"active":true}`. Kelas yang dihasilkan menggunakan atribut Python bernama `user_id` sambil menerima kunci asli melalui alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Dengan Pydantic v2 terpasang, panggil `User.model_validate_json(text)` pada string JSON. Gunakan `user.model_dump(by_alias=True, exclude_unset=True)` pada instance hasil untuk mempertahankan kunci asli dan menghilangkan bidang yang tidak ada.

## Bagaimana array, bidang hilang, dan null ditangani?

Array tingkat teratas menggunakan `RootModel`. Generator memeriksa semua item dan menggabungkan bidang antarobjek. Model bertingkat muncul sebelum kelas yang menggunakannya.

Jika setiap objek memiliki `name` tetapi beberapa nilainya null, bidang seperti `name: str | None` tetap wajib. Jika beberapa objek tidak memilikinya, `name: str | None = None` memungkinkan bidang itu dihilangkan. Aturan ini penting saat memvalidasi permintaan API dengan FastAPI.

## Apa yang perlu ditinjau sebelum memakai kode?

Array kosong, bidang yang hanya null, dan tipe tidak kompatibel dapat menghasilkan `Any`. Tanggal dan URL tetap berupa string. Contoh tidak dapat memastikan kunci yang dijamin API, nilai yang diizinkan, atau batasan yang harus diterapkan. Tinjau tipe dan nilai default terhadap kontrak API. Untuk deskripsi yang tidak bergantung bahasa, coba [generator JSON Schema](../json-schema-generator/).
