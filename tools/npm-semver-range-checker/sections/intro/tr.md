## Bir sürüm npm bağımlılığının koşullarını karşılıyor mu?

`package.json` dosyasında bir bağımlılık veya eş bağımlılık (peer dependency) için belirtilen sürüm aralığını tırnak işaretleri olmadan girin. Her satıra bir tam sürüm numarası yapıştırın. Örneğin `^1.2.3` aralığı `1.2.3` ve `1.10.0` sürümlerini kapsar, ancak `2.0.0` sürümünü kapsamaz. Bu üç sürüm arasında eşleşen en yüksek sürüm `1.10.0` olur.

Araç, npm’in node-semver kütüphanesini tarayıcınızda çalıştırır. Özel derlemeler dahil yalnızca girdiğiniz sürümleri kontrol eder. npm paket kayıt defterine bağlanmaz ve kilit dosyasına göre hangi sürümün kurulacağını tahmin etmez. Eşleşen sürümleri kopyaladığınızda giriş sırası ve derleme üstverileri korunur. İki sürümün önceliği eşitse listede önce gelen sürüm seçilir.

## Düzeltme işareti, tilde ve birleşik sürüm aralıkları nasıl okunur?

- **Düzeltme işareti (^)** sıfırdan farklı ilk bileşenin sağındaki bileşenlerin değişmesine izin verir. Örneğin `^0.2.3` aralığı `0.2.9` sürümünü kapsar, ancak `0.3.0` sürümünü kapsamaz.
- **Tilde (~)** alt sürüm numarası belirtildiğinde yama güncellemelerine izin verir. `~1.2.3` aralığı `1.3.0` sürümünden önce sona erer.
- **Boşluk** koşulları birleştirir. `>=1.2.0 <2.0.0` aralığında her iki koşul da sağlanmalıdır. Alternatifleri belirtmek için `||` kullanın. Örneğin `1.x || 3.x` ifadesi bu iki aralıktan birine uyan sürümleri kabul eder.
- **Kısa çizgi (-)** ile belirtilen aralıklarda her iki uçtaki tam sürüm numaraları da aralığa dahildir. Örneğin `1.2.3 - 2.0.0` her iki sınırı da kapsar. Tüm kararlı sürümleri kontrol etmek için `*` kullanın.

## Bir ön sürüm neden aralığın dışında kalır?

npm normalde ön sürümleri atlar. `>=1.2.3-beta.1 <2.0.0` aralığı `1.2.3-beta.2` sürümünü kapsar, ancak temel sürüm numarası farklı olan `1.3.0-beta.1` sürümünü dışarıda bırakır. Aralığın açılımında `<2.0.0-0` gibi bir üst sınır, bir sonraki ana sürümün en erken ön sürümünü bile kapsam dışı bırakır.

`+build.7` gibi derleme üstverileri sürüm önceliğini etkilemez. `latest` gibi bir etiket sürüm numarası değildir. Paket bildirim dosyasını incelemek için [JSON Biçimlendirici](/tr/tools/json-formatter/) aracını açın. İki yazılım envanterindeki bağımlılıkları karşılaştırmak için [SBOM Karşılaştırması](/tr/tools/sbom-diff/) aracını kullanın.
