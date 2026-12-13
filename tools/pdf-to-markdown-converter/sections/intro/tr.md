## PDF Markdown’a nasıl dönüştürülür?

Seçilebilir metin içeren bir PDF açın. Dönüştürücü sayfaları cihazınızda okur ve Markdown kaynak metnini gösterir. Başlıkları ve listeleri kontrol edin, ardından sonucu notlarınıza kopyalayın veya UTF-8 `.md` dosyası indirin. Biçimlendirmeyi [Markdown önizleyicide](../markdown-previewer/) inceleyebilirsiniz.

## Notlarınızda sayfa referanslarını koruyun

Her sayfadan önce `<!-- page: 3 -->` gibi yorumlar eklemek için sayfa numaralarını açın. Bu yorumlar özgün belgede bir alıntıyı bulmanızı sağlar ve çoğu Markdown görüntüsünde gizli kalır. Kesintisiz notlar için seçeneği kapatın. Bu ayar önizlemeyi, panoya kopyalanan metni ve indirilen dosyayı değiştirir.

## Hangi PDF’ler daha iyi çalışır?

Metin katmanı içeren tek sütunlu raporlar, ders notları ve makaleler en iyi sonucu verir. Dönüştürücü yazı boyutundan başlıkları tahmin eder, bölünmüş satırları birleştirir ve basit madde işaretli ve numaralı listeleri tanır. Köşeli parantez ve yıldız gibi gerçek karakterlerin okunabilir kalması için kaynakta Markdown noktalama işaretlerini kaçış karakterleriyle korur.

Sütunlar birbirine karışabilir, tablo hücreleri birleşebilir ve üst veya alt bilgiler tekrarlanabilir. Bunları özgün belgeyle karşılaştırın. Düzenlenebilir satır ve sütunlar için [PDF’den Tablo Çıkar](../extract-pdf-tables/) aracını deneyin. Görseller, grafikler, gömülü dosyalar ve görsel stiller dahil edilmez.

## Bir sayfa eksikse ne yapmalıyım?

Taranmış bir belge yalnızca görsel içerebilir. Çıkarılabilir ana metin bulunmayan sayfalar işaretlenir. Önce aranabilir bir katman eklemek için [PDF OCR](../pdf-ocr/) kullanın, ardından oluşan PDF’yi burada açın. Markdown söz dizimi içermeyen düz metin için [PDF metin çıkarıcı](../pdf-text-extractor/) aracını kullanın.
