## İki CSV dosyası sütuna göre nasıl birleştirilir?

İki CSV dosyasını açın ve her birinde eşleştirme sütununu seçin. Bir fiyat listesindeki `SKU` ile stok dosyasındaki `Product code` gibi, sütun başlıkları farklı olabilir. Sütun adlarını her dosyanın boş olmayan ilk satırına yazın. Kayıtları birleştirmek için **Dosyaları birleştir** düğmesini kullanın.

Eşleştirme, seçili sütunlardaki değerlerin birebir aynı olmasına dayanır. Örneğin `0012` ve `12` farklı anahtarlardır. Boş anahtar içeren satırlar eşleşmez. Stok kaydıyla eşleşen bir ürünü, stok kaydı olmayan bir ürünü ve fiyat listesinde bulunmayan bir ürüne ait stok kaydını görmek için fiyat ve stok örneğini deneyin.

## Eşleşmeleri ve eşleşmeyen satırları bulma

**Eşleşenler** görünümünde eşleşen kayıtlar birleştirilmiş olarak gösterilir. **Yalnızca birinci dosyada** ve **Yalnızca ikinci dosyada** görünümleri diğer dosyada karşılığı bulunmayan kayıtları gösterir. **Tüm satırlar** görünümünde eşleşen ve eşleşmeyen kayıtların tamamı yer alır. Önizlemede yalnızca ilk birkaç satır görünse bile indirme dosyası seçili görünümdeki tüm satırları içerir.

Rapor, eşleştirme sütunlarını tek bir anahtar sütunda birleştirir ve eşleşme durumunu ekler. İki dosyadaki diğer sütunları korur ve yinelenen başlıklara farklı adlar verir. Bir anahtar birden çok kez kullanılmışsa eşleşen her kayıt çifti için ayrı bir satır oluşur. Örneğin aynı SKU’ya ait bir fiyat satırı ve iki stok satırı, iki birleşik satır oluşturur.

## CSV dosyasını elektronik tabloda kullanma

İndirilen CSV dosyası UTF-8 kodlamalıdır. Excel, Google E-Tablolar veya LibreOffice’e aktarabilirsiniz. Kimliklerdeki baştaki sıfırları korumak için ilgili sütunları metin olarak içe aktarın. Her iki girdi dosyası da tarayıcınızda işlenir.
