## JSON’u anahtar yollarına düzleştirin

Bir API yanıtı yapıştırın veya UTF-8 dosyası açın. **Düzleştir**, iç içe alanları tek bir JSON nesnesine dönüştürür. Örneğin `{"user":{"name":"Maya"},"tags":["web","app"]}`, `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}` olur. Bu, yanıtlar arasındaki alanları karşılaştırmayı veya çeviri anahtarlarını düzenlemeyi kolaylaştırır. Kayıtları tablo sütunlarına yerleştirmek için [JSON’dan CSV’ye dönüştürücüyü](/tr/tools/json-to-csv-converter/) kullanın.

## Nesneleri ve dizileri geri oluşturun

Düz bir nesneden iç içe JSON oluşturmak için **Yeniden oluştur** seçin veya dönüşümü tersine çevirmek için sonucu girdi olarak kullanın. Nokta nesne anahtarlarını ayırır. Dizi indeksleri sıfırdan başlar ve köşeli parantez içindedir. Kök dizi `[0].name` gibi yollar kullanır. `items.0` yolu `0` adlı nesne anahtarını, `items[0]` ise bir dizi öğesini belirtir.

Gerçek bir nokta, köşeli parantez veya boş ad için köşeli parantez içinde tırnaklı anahtar kullanın. Örneğin `["a.b"]` tek bir anahtarı temsil eder. JSON’da tırnaklar `{"[\"a.b\"]":1}` örneğindeki gibi kaçış karakteri gerektirir. Araç büyük sayıları, null değerleri, boş nesneleri ve boş dizileri korur. Boş kök dizi `[]` olarak kalır.

## Dönüşüm neden başarısız olabilir?

Her düz değer skaler, boş nesne veya boş dizi olmalıdır. Veri kaybını önlemek için yinelenen anahtarlar, eksik dizi indeksleri ve `a` ile `a.b` gibi çakışmalar reddedilir. Girdiyi incelemek için [JSON biçimlendiriciyi](/tr/tools/json-formatter/) kullanın. Tüm işlem tarayıcıda kalır. Girdi ve çıktı ayrı ayrı 1 MiB, en fazla 64 düzey ve 50.000 düğümle sınırlıdır.
