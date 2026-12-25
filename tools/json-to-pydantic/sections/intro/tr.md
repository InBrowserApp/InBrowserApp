## JSON yanıtından Pydantic modelleri oluşturun

Bir JSON nesnesi veya dizisi yapıştırın ya da yerel dosya açın. Kök modeli adlandırın, ardından kodu kopyalayın veya `models.py` indirin. Oluşturucu tarayıcınızda çalışır ve Python 3.10+ ile Pydantic v2 için içe aktarımları içerir.

Örneğin modeli `User` olarak adlandırın ve `{"userId":42,"active":true}` girin. Oluşturulan sınıf `user_id` adlı Python özniteliğini kullanırken özgün anahtarı takma adla kabul eder.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Pydantic v2 yüklüyken JSON dizesinde `User.model_validate_json(text)` çağırın. Özgün anahtarları korumak ve eksik alanları atlamak için oluşan örnekte `user.model_dump(by_alias=True, exclude_unset=True)` kullanın.

## Diziler, eksik alanlar ve null nasıl işlenir?

Kök dizi `RootModel` kullanır. Oluşturucu tüm öğeleri inceler ve nesnelerdeki alanları birleştirir. İç içe modeller, onları kullanan sınıflardan önce görünür.

Her nesne `name` içeriyor ama bazı değerler null ise `name: str | None` gibi bir alan yine zorunludur. Bazı nesneler alanı içermiyorsa `name: str | None = None` alanın atlanmasına izin verir. Bu kurallar FastAPI ile API isteklerini doğrularken önemlidir.

## Kodu kullanmadan önce neyi kontrol etmeliyim?

Boş diziler, yalnızca null içeren alanlar ve uyumsuz türler `Any` üretebilir. Tarihler ve URL’ler dize kalır. Bir örnek API’nin hangi anahtarları garanti ettiğini, hangi değerlerin izinli olduğunu veya hangi kısıtların uygulanacağını söylemez. Türleri ve varsayılanları API sözleşmesiyle karşılaştırın. Dilden bağımsız açıklama için [JSON Schema oluşturucuyu](../json-schema-generator/) deneyin.
