## Elektronik tablo satırlarını Google Earth yer işaretlerine dönüştürün

UTF-8 CSV veya TSV dosyası açın ya da Excel veya Google Sheets hücrelerini yapıştırın. Ayırıcıyı, sütun başlıklarını ve seçili alanları kontrol edin. Boş olmayan her veri satırı bir yer işareti olur. Yalnızca seçili sütunlar dışa aktarılır. İşlem tarayıcınızda kalır.

WGS 84 ondalık derece kullanın. Güney ve batı negatiftir. Başlık yoksa önce enlemi, sonra boylamı yerleştirin. Ondalık virgül için sütunlar arasında sekme veya noktalı virgül kullanın. Örneğin `48.8583,2.2945` satırı KML’de `2.2945,48.8583` olur çünkü dosyada boylam önce gelir.

## Adlar, açıklamalar ve yollar

Her noktayı etiketlemek için ad sütunu, bilgi balonunda düz metin için açıklama sütunu seçin. Yükseklik isteğe bağlıdır ve deniz seviyesinden metre cinsindendir. Boş yükseklik noktayı zemine yerleştirir.

En az iki noktayı satır sırasıyla bağlamak için yol seçeneğini seçin. Çizgi zemini izler ve noktaların yüksekliklerini dikkate almaz. Yolları izlemez. İndirmeden önce bildirilen ilk hatayı düzeltin. Önizleme en fazla beş nokta gösterir; indirilen dosya tümünü içerir.

Kaydedilen dosyayı Google Earth veya [KML görüntüleyicide](../kml-viewer/) açın. Ters dönüşüm için [KML’den CSV’ye](../kml-to-csv-converter/) kullanın. GPS cihazı için [CSV’den GPX’e](../csv-to-gpx-converter/) deneyin.
