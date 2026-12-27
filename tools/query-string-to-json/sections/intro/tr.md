## URL parametrelerini JSON’a dönüştürme

Bir sorgu dizesi, `application/x-www-form-urlencoded` ile kodlanmış form gövdesi veya tam bir HTTP ya da HTTPS URL’si yapıştırın. Sonuç yazdıkça güncellenir. Yalnızca sorgu dönüştürülür; sayfa adresi ve `#` sonrasındaki parça dışarıda bırakılır. Dönüşüm, URL açılmadan veya veri yüklenmeden tarayıcınızda gerçekleşir.

Örneğin `?q=C%2B%2B+guide&tag=web&tag=api&page=02`, `{"q":"C++ guide","tag":["web","api"],"page":"02"}` olur. Bu, bir API isteğini yeniden oluştururken veya birden fazla değer kabul eden filtreyi kontrol ederken yararlıdır.

- Artı işareti boşluğu temsil eder. Gerçek artı için `%2B`, değer içindeki ve işareti için `%26`, diyez için `%23` kullanın. Değerler UTF-8 ile bir kez çözülür.
- `flag` veya `flag=` gibi değeri olmayan bir anahtar boş dize üretir. Sayılar ve mantıksal değerler metin olarak kalır; böylece `007` gibi kimlikler baştaki sıfırlarını korur.
- Yinelenen anahtarlar, değerlerin göründüğü sırada diziler oluşturur. Köşeli ayraçlar ve noktalar anahtarın parçasıdır. Örneğin `item[]=a&item[]=b`, `{"item[]":["a","b"]}` üretir.

## JSON’u tekrar sorgu dizesine dönüştürme

Sonucu giriş kutusuna taşımak için Yönü değiştir seçeneğini kullanın veya JSON’u yapıştırmadan önce yönü değiştirin. `{"active":true,"id":[7,8]}` gibi düz bir nesne girin. Sonuç, başında soru işareti olmadan `active=true&id=7&id=8` olur. Sonucu sayfa adresiyle birleştirmek için [URL oluşturucuyu](../url-parser-builder/) kullanın.

Diziler yinelenen parametrelere dönüşür. İç içe nesneler, null değerleri ve boş diziler için tek bir standart form gösterimi yoktur. Dönüştürmeden önce API’nizin beklediği biçimi seçin. Tek bir parametreye gömülü JSON dizesi için [URL bileşeni kodlayıcısını](../url-component-encoder-decoder/) kullanın.

## Gidiş dönüşte ne değişir?

Tek bir değer, başlangıçta sayı veya tek elemanlı dizi olsa bile dizeye dönüşür. Aynı anahtara sahip değerler gruplanır ve boşluklar `+` olarak yazılır. Parametrelerin yazımı ve sırası değişebilir. Bir hizmet tam eşleşme gerektiriyorsa, örneğin imzalı bir indirme bağlantısında, özgün URL’yi saklayın.
