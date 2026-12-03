## Ölçüm verilerinden hata çubuklu grafik oluşturun

Ölçümleri hata çubuklarıyla çizmek için bir hesap tablosundan veri yapıştırın veya CSV ya da TSV dosyası açın. Tekrarlı ölçümlerden grup ortalamalarını ve değişkenliklerini hesaplayabilir veya önceden hesapladığınız değerleri ve hata miktarlarını girebilirsiniz. Nokta, ölçülen ya da hesaplanan değeri gösterir. Uçlarında kısa çizgiler olan hata çubuğu ise hata aralığını gösterir.

## Verilerinizi biçimlendirin

### Tekrarlı ölçümler

**Tekrarlı ölçümler** seçeneğini seçin ve iki sütun kullanın. İlk sütuna grup adını veya sayısal X değerini, ikinci sütuna ölçüm değerini girin. A grubundaki üç ölçümü çizmek için örneğin `Group,Measurement` başlığını yazın, ardından `A,8`, `A,10` ve `A,12` değerlerini ayrı satırlara girin. Bu ölçümlerin ortalaması 10, örneklem standart sapması 2'dir.

### Hata değerleri hesaplanmış veriler

Noktada gösterilecek değeri ve hata çubuklarının uzunluğunu biliyorsanız **Hatası belirtilen değerler** seçeneğini seçin. Örneğin `A,10,2` satırı 10'da bir nokta ve 8 ile 12 arasında bir hata çubuğu oluşturur. Dört sütunlu `A,10,1,3` satırında çubuğun uçları 9 ve 13'tür. Noktadan çubuğun uçlarına olan uzaklıkları ölçümle aynı birimde girin. İlk satırın veri olarak mı yoksa başlık olarak mı okunacağını **İlk satırda sütun adları var** seçeneğiyle belirtin.

## Hata çubuklarının neyi gösterdiğini seçin

Tekrarlı ölçümlerde **Örneklem standart sapması (SD)**, ölçümlerin ortalama etrafında ne kadar yayıldığını gösterir. **Ortalamanın standart hatası (SEM)**, bağımsız ölçümler için ortalamanın ne kadar kesin tahmin edildiğini gösterir. Araç SEM değerini hesaplamak için örneklem standart sapmasını ölçüm sayısının kareköküne böler. Bir grupta tek ölçüm varsa grafikte yalnızca nokta görünür.

Hata değerlerini doğrudan girdiğinizde, çubukların örneğin SD’yi mi yoksa %95 güven aralığını mı gösterdiğini **Hata çubuğu etiketi** alanında belirtin. Okurların aralıkları yorumlayabilmesi için raporda hata çubuklarının neyi gösterdiğini ve örneklem büyüklüğünü yazın.

## Grafiği etiketleyin, ölçeklendirin ve dışa aktarın

Kontrol veya uygulama grupları için **Kategoriler** seçeneğini kullanın. Ölçüm zamanlarını, dozları veya başka sayıları X ekseninde gerçek aralıklarıyla yerleştirmek için **Sayısal değerler** seçeneğini kullanın. Dışa aktarmadan önce eksen etiketlerini ve birimlerini belirleyin. Örneğin X ekseninde Zaman (min) yazması için etiket olarak Zaman, birim olarak min girin.

Grafiği rapora veya sunuma eklemek için **PNG indir** düğmesini kullanın. Noktaları, eksenleri ve metni sonradan düzenleyebilmek için **SVG indir** düğmesini kullanın. İçe aktarma, hesaplama ve dışa aktarma işlemleri tarayıcınızda gerçekleşir.
