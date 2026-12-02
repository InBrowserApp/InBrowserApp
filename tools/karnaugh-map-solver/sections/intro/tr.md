## Doğruluk tablosu ve Karnaugh haritası oluşturun

İki, üç veya dört değişken seçin. Doğruluk tablosundaki veya Karnaugh haritasındaki bir çıkışa basarak değeri sırayla `0`, `1` ve `X` yapın. Değişiklikler iki görünümde de aynı anda görünür. Haritadaki küçük sayılar doğruluk tablosunun satır numaralarıdır. Örneğin dört değişkenli haritada `5` numaralı hücre `A B C D = 0 1 0 1` girişlerine karşılık gelir.

En sade Boole ifadesini görmek için **SOP** veya **POS** biçimini seçin. Hücrelerini vurgulamak için bir gruba basın. Sonucu almak için **İfadeyi kopyala** düğmesini kullanın. **Temizle** geçerli tablodaki çıkışları `0` yapar. Değişken sayısını değiştirdiğinizde her tablo kendi değerlerini korur. Bir değeri değiştirdikten, tabloyu temizledikten veya örneği yükledikten sonra önceki tabloyu geri getirmek için **Geri al** düğmesini kullanın.

## Haritanın karşılıklı kenarlarından bir grup oluşturun

Dört değişkenli başlangıç örneğinde `1` değerini alan hücreler `0, 2, 5, 7, 8, 10, 13, 15` numaralı hücrelerdir. Satır ve sütun başlıkları `00, 01, 11, 10` Gray kodu sırasını izler. Böylece komşu hücrelerin yalnızca bir giriş biti farklıdır. Sol ve sağ kenarlar komşudur, üst ve alt kenarlar da öyle.

Dört köşe hücresinde `B = 0` ve `D = 0` olduğundan bu grup `B'D'` terimini verir. `5, 7, 13, 15` numaralı hücrelerde `B = 1` ve `D = 1` olduğundan bu grup `BD` terimini verir. İkisi birleştiğinde sadeleştirilmiş sonuç `B'D' + BD` olur. `B` ve `D` aynı değeri aldığında ifade doğrudur.

## SOP, POS ve değeri fark etmeyen hücreler nedir?

**Çarpımların toplamı (SOP)** biçiminde `1` değerli hücreler gruplanır. Her grup bir VE terimi verir, terimler VEYA ile birleştirilir. **Toplamların çarpımı (POS)** biçiminde `0` değerli hücreler gruplanır. Her grup bir VEYA terimi verir, terimler VE ile birleştirilir. Kesme işareti değili gösterir. Örneğin `B'`, B'nin değili anlamına gelir.

Bir giriş birleşiminde iki çıkış değeri de kabul edilebiliyorsa çıkışı `X` yapın. Bu hücreler, daha az terim veya daha az değişken kullanımı sağlayabiliyorsa bir gruba katılabilir. Araç önce terim sayısını, sonra değişkenlerin toplam kullanım sayısını en aza indirir. Aynı en küçük sonuca birden fazla ifadeyle ulaşılabilir.
