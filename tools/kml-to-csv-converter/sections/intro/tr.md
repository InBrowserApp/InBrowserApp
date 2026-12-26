## Google Earth koordinatları CSV’ye nasıl dönüştürülür?

Bir KML veya KMZ dosyası açın ve ilk satırları kontrol edin. Her koordinat ayrı bir satır oluşturur. Dosyada birden fazla tür varsa yalnızca işaretleri dışa aktarmak için Nokta’yı, rota boyunca köşeleri listelemek için Yol’u seçin. CSV’yi indirip Excel’de veya başka bir elektronik tablo programında açın. Görsel kontrol için [KML ve KMZ görüntüleyicisini](../kml-viewer/) kullanın.

KML’de önce boylam gelir. Örneğin `-122.4,37.8,12`; enlem `37.8`, boylam `-122.4` ve yükseklik `12` metre olarak ayrılır. Eksik yükseklik boş kalır. Değer, araziye veya yükseklik moduna göre ayarlanmadan kaydedildiği gibi kopyalanır.

## Bir yer işareti neden birden fazla kez görünür?

On köşeli bir yol on satır oluşturur. CSV her koordinatla birlikte adı ve klasör yolunu korur. `placemark`, `part` ve `vertex` sütunları 1’den başlar; böylece adlar tekrarlansa bile özgün sıra yeniden oluşturulabilir. Çokgende dış sınır için halka 0, delikler için halka 1, 2 ve devamı kullanılır. Varsa kapanış koordinatı korunur. İz zamanları koordinatlarla sıralarına göre eşleştirilir.

UTF-8 CSV, virgül ve sabit İngilizce sütun adları kullanır. Elektronik tablo formülü başlatabilecek metnin önüne kesme işareti eklenir. Negatif koordinatlar sayısal kalır. Satırları yeniden haritada göstermek için CSV’yi [koordinat haritasında](../csv-excel-coordinate-map/) açın.

## Hangi veriler dahil edilir?

Dönüştürme tarayıcınızda gerçekleşir. KMZ için dönüştürücü ana KML belgesini okur ve arşivin kökündeki `doc.kml` dosyasını tercih eder. Ağ bağlantılarını izlemez. Stiller, görseller, açıklamalar ve özel öznitelikler dahil edilmez. Geometriyi harita öğeleri olarak korumak için [KML’den GeoJSON’a dönüştürücüyü](../kml-geojson-converter/) deneyin.

Ana KML belgesi en fazla 8 MiB ve 100.000 koordinat içerebilir. Tekrarlanan adlar, klasör yolları ve zamanlar toplam 8 milyon karakterle sınırlıdır. Daha büyük haritalar için Google Earth’ten klasörleri ayrı ayrı dışa aktarın.
