## JSON verisini Python dict veya list değerine dönüştürün

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 kodlu bir JSON dosyası açın. Dönüştürücü tarayıcınızda yerel olarak çalışır. İfadeyi bir not defterine, test verisine veya betiğe kopyalayın. İndirme, aynı değerin `data` değişkenine atandığı `data.py` dosyasını oluşturur. Dosya özgün verileri içerdiğinden paylaşmadan önce içeriğini kontrol edin.

Örneğin `{"id":"007","active":true,"tags":[null,"false"]}` şu Python sözlüğüne dönüşür.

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

JSON nesneleri sözlüklere, diziler listelere dönüşür. Dönüştürücü anahtar sırasını, boş nesneleri ve boş listeleri korur. `true`, `false` ve `null` değerlerini yalnızca dizgelerin dışında değer olduklarında `True`, `False` ve `None` olarak değiştirir. `"12"` gibi bir anahtar dizge olarak kalır.

## Bunun yerine json.loads ne zaman kullanılmalı

Çalışma zamanında değişen bir API yanıtı için `import json` sonrasında `json.loads(text)` kullanın. Açık bir dosya için `json.load(file)` kullanın. Python literali, her seferinde JSON ayrıştırmadan düzenleyebileceğiniz sabit bir örnek için kullanışlıdır. Türlendirilmiş modeller ve doğrulama için [JSON’dan Pydantic’e](../json-to-pydantic/) aracını kullanın.

## Büyük sayılar ve geçersiz girdi

Tam sayı basamakları doğrudan kopyalanır. `9007199254740993` gibi bir kimlik tam değerini korur. Dönüştürücü, Python’ın varsayılan ondalık dönüşüm sınırına uymak için tam sayı literallerini 4.300 basamakla sınırlar. Ondalık nokta veya üs içeren sayılar Python float değerlerine dönüşür ve yuvarlanabilir. Başında sıfır olan kimlikleri tırnak içinde tutun.

Bir değerin kaybolmasını önlemek için yinelenen nesne anahtarları reddedilir. Yorumları ve sondaki virgülleri kaldırın ve anahtarları çift tırnak içine alın. Hatalı girdiyi [JSON Onarma](../json-repair/) aracında inceleyebilirsiniz. Dönüştürücü en fazla 256 KiB, 32 iç içe kapsayıcı ve toplam 20.000 nesne üyesi ve dizi öğesi kabul eder.
