## Hangi soğutucuyu seçmeliyim?

Sabit yük altında çalışan tek bir güç yarı iletkeni için uygun soğutucuları belirlerken izin verilen en yüksek ısıl direnci kullanın. Aynı ısı akışında °C/W değeri düştükçe sıcaklık artışı azalır. K/W cinsinden sayısal değer aynıdır. Soğutucuları kasa içinde beklenen hava debisine ve montaj yönüne göre karşılaştırın.

**Isı olarak yayılan gücü** girin. Bu değeri yüke aktarılan güçle karıştırmayın. Örneğin kendi besleme akımını ihmal edersek 2 A akımda 5 V gerilim düşümü olan bir doğrusal regülatör yaklaşık 10 W ısı yayar. Dirençli bir yükte gücü bulmak için [Ohm yasası hesaplayıcısını](../ohms-law-calculator/) kullanabilirsiniz.

Soğutucu yakınında beklenen en yüksek hava sıcaklığını kullanın. Tasarım sınırını bileşenin izin verilen mutlak maksimum jonksiyon sıcaklığının altında seçin. Soğutucuya bağlanan kılıf yüzeyi için **RθJC** değerine bakın. Termal ped veya macun ile montaj yüzeyleri arasındaki temasın toplam ısıl direnci için **RθCS** değerini kullanın. Bu iki değerin yerine jonksiyon ile ortam arasındaki ısıl direnci kullanmayın.

## Soğutucunun ısıl direnci nasıl hesaplanır?

Soğutucu ile ortam arasında izin verilen en yüksek ısıl direnç `RθSA = (Tlimit − Ta) / P − RθJC − RθCS` formülüyle bulunur. Güç 10 W, ortam sıcaklığı 40 °C, jonksiyon sınırı 100 °C, jonksiyon ile kılıf arasındaki ısıl direnç 1,5 °C/W ve arayüz ısıl direnci 0,5 °C/W ise soğutucunun ısıl direnci **4 °C/W veya daha düşük** olmalıdır. Gösterilen üst sınır gerektiğinde aşağı yuvarlanır.

Sıcaklıkları kontrol etmek için soğutucu direncini 3 °C/W olarak girin. Ortam sıcaklığı olan 40 °C üzerine soğutucu için 30 °C, arayüz için 5 °C ve bileşenin içi için 15 °C ekleyin. Soğutucu tabanı 70 °C, kılıf 75 °C ve jonksiyon 90 °C sıcaklığa ulaşır. Sınıra kadar 10 °C pay kalır.

## Bu tahmin hangi koşullarda geçerlidir?

Bu seri model, ısının neredeyse tamamının kılıf ve soğutucu üzerinden aktığını varsayar. Baskılı devre kartı üzerinden önemli miktarda ısı akışını, ortak kullanılan soğutucuları veya kısa darbeleri hesaba katmaz. Çalışma sırasında hava debisi, temas basıncı ve güç kayıpları değişebilir. Tahmine güvenmeden önce sıcaklıkları en olumsuz koşullarda doğrulayın.
