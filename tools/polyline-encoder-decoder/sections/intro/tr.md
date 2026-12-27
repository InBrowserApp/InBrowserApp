## Bir rotanın kodu nasıl çözülür?

**Kodu çöz** seçeneğini seçin ve rota hizmetinin yanıtındaki kodlanmış çoklu çizgiyi yapıştırın. Elde edilen koordinatları kopyalayın veya şekli çevrimdışı haritada kontrol edin. Her satır önce enlem, sonra boylam içerir. GeoJSON ters sırayı kullanır. Zaten bir GeoJSON rotanız varsa [GeoJSON Görüntüleyici](../geojson-viewer/) ile açın.

Örneğin beş ondalık basamaklı [Google Maps örneği](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=tr) çözüldüğünde üç nokta elde edilir:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Tersini yapmak için **Kodla** seçeneğini seçin ve her satıra bir çift girin. Değerleri virgülle ayırın veya `38,5; -120,2` örneğinde olduğu gibi ondalık virgülle birlikte noktalı virgül kullanın. Boş satırlar atlanır. Noktaların sırası önemlidir.

## Hangi hassasiyeti seçmeliyim?

Standart Google kodlanmış çoklu çizgi biçimi için **5**, OSRM gibi hizmetlerdeki `polyline6` için **6** kullanın. Bu ayar dizgede saklanmaz. Yanlış hassasiyet, on kat küçük veya büyük ama geçerli koordinatlar üretebilir. Sonucu kullanmadan önce bilinen bir noktayı kontrol edin.

Kodlama, koordinatları seçilen hassasiyete yuvarlar ve ardışık noktalar arasındaki değişimleri saklar. Kod çözme, yuvarlama sırasında kaybolan basamakları geri getiremez. Harita, yolları aramadan veya koordinatları bir harita sunucusuna göndermeden noktaları birleştirir.

## Çoklu çizginin kodu neden çözülemiyor?

JSON dizgesinde ters eğik çizgi `\\` olarak görünür. Önce JSON verisini ayrıştırın ve kaçış uygulanmış her çift için tek bir ters eğik çizgi içeren gerçek değeri yapıştırın. Tırnak işaretlerini veya URL için kodlanmış bir değeri eklemeyin. Bu araç Google tarzı iki boyutlu çoklu çizgileri destekler, HERE Flexible Polyline biçimini desteklemez.

GPX izi için enlem ve boylam başlıkları ekleyin ve [CSV'den GPX'e Dönüştürücü](../csv-to-gpx-converter/) kullanın.
