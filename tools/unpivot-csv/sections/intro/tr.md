## Geniş bir tabloyu uzun biçime dönüştürün

Aylık satış raporlarında her ay genellikle ayrı bir sütunda yer alır. Birçok grafik, veritabanı ve analiz aracı tek bir tarih ve tek bir değer sütunu gerektirir. **Sütunları satırlara dönüştürme**, her ölçüm için kimlikleri tekrarlar. Kayıtları toplamadan ayrı ayrı korur.

Excel veya Google E-Tablolar'dan bir aralık yapıştırın ya da UTF-8 kodlu bir CSV veya TSV dosyası açın. Her sütunun farklı bir adı olduğu bir başlık satırı kullanın. Ürün ve mağaza gibi korunacak sütunları işaretleyin. Gerekirse iki yeni sütunu yeniden adlandırın. Önizleme önce özgün satır, ardından özgün sütun sırasını izler.

## İki aylık örnek

`Ürün,Ocak,Şubat` başlıkları ve `Çay,12,9` satırı için Ürün sütununu koruyun ve yeni sütunlara Ay ve Satış adını verin. Çıktı satırları `Çay,Ocak,12` ve `Çay,Şubat,9` olur. Boş değerler dahil edildiğinde on ürün ve on iki ay sütunu **120 satır** oluşturur.

Eksik ölçümleri korumak için **Boş değerleri atla** seçeneğini kapalı bırakın. Açıldığında boş hücreler kaldırılır ancak sıfır korunur. Başında sıfır bulunan kimlikler için indirilen CSV dosyasını e-tablonuza metin olarak içe aktarın. Araç, dışa aktarırken olası formüllerin önüne kesme işareti ekler.

## Bunun yerine ne zaman devrik veya pivot tablo kullanmalıyım?

Satır ve sütun eksenlerinin tamamını değiştirmek için [CSV devrikleştirme aracını](../csv-transposer/) kullanın. Uzun kayıtları gruba göre özetlemek için [pivot tablo oluşturucuyu](../pivot-table-generator/) kullanın. Excel çalışma kitabı için önce aralığı kopyalayın veya [çalışma sayfasını CSV olarak dışa aktarın](../spreadsheet-data-export/).
