## Havada ne kadar su buharı var?

**20 °C (68 °F) ve %50 bağıl nemde**, her metreküp hava yaklaşık **8,62 g** su buharı içerir. 30 °C'de aynı bağıl nemde yaklaşık **15,14 g** içerir. Yüzde tek başına ne kadar nem bulunduğunu göstermez.

Aynı yerde ve zamanda ölçülen sıcaklığı ve bağıl nemi girin. Mutlak nem, hava hacmi başına su buharı kütlesidir ve g/m³ ile ifade edilir. Bağıl nem, gerçek buhar basıncını o sıcaklıktaki doyma basıncıyla karşılaştırır.

## Bir oda için değişim nasıl tahmin edilir?

Dikdörtgen bir odada uzunluk, genişlik ve tavan yüksekliğini çarpın. 5 × 4 × 2,5 m boyutlarındaki odanın hacmi **50 m³** olur. 20 °C ve %50 bağıl nemde havası yaklaşık **431,20 g** su buharı içerir. Aynı sıcaklıkta %30'a ulaşmak için havadan yaklaşık **172,48 g** ayrılmalıdır.

Hesaplayıcı hacimle çarpmadan önce yuvarlanmamış yoğunlukları kullanır. Kapalı alanda düzgün koşullar varsayar. Hava değişimi, odadaki kişiler ve mobilya veya duvarlarda depolanan nem gerçek odaları etkiler. Bu tek seferlik bir değişimdir; nemlendirici veya nem alıcının saatlik kapasitesi değildir. Havalandırmayı kontrol etmek için [saatlik hava değişimi hesaplayıcısını](../air-changes-per-hour-calculator/) kullanın.

## Mutlak nem formülü

°C cinsinden T sıcaklığı için Magnus yaklaşımı, sıvı su üzerindeki doyma basıncını pascal cinsinden verir. Donma noktasının altında buz üzerindeki doyma farklıdır.

- `es = 610.94 × exp(17.625 × T / (243.04 + T))`
- `e = es × RH / 100`; burada RH yüzde cinsinden bağıl nemdir.
- `AH = 1000 × e / (461.5 × (T + 273.15))` g/m³ cinsindendir ve su buharı için ideal gaz yasasını kullanır.

Yoğuşmanın başlayabileceği sıcaklık için [çiğ noktası hesaplayıcısını](../dew-point-calculator/) kullanın. Kilogram kuru hava başına gram buhar için [yaş termometre hesaplayıcısındaki](../wet-bulb-calculator/) nem oranını kullanın.
