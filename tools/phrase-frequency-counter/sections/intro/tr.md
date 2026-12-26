## Tekrarlanan ifadeler nasıl bulunur?

Bir taslak veya anket yanıtlarını yapıştırın. **hızlı teslimat** gibi tekrar eden çiftleri bulmak için ifade başına iki kelimeyle başlayın. Kelime sıklığı listesi için bir, daha uzun ifadeler için üç ila beş kelime seçin. Belirli bir kelimeyi veya parçasını içeren ifadeleri bulmak için filtreyi kullanın. Eşleşen satırları UTF-8 kodlu CSV olarak indirin.

## Sayılar ve yüzdeler nasıl hesaplanır?

Ardışık kelime dizisine **n-gram** denir. Bir çift bigram, üçlü bir grup trigramdır. Sayma penceresi her seferinde bir kelime ilerler; bu nedenle geçişler örtüşebilir.

Örneğin **kırmızı mavi kırmızı mavi** üç çift içerir. **kırmızı mavi** iki, **mavi kırmızı** bir kez geçer. Payları **%66,67** ve **%33,33**'tür. Payda, filtrelemeden sonra da seçilen uzunluktaki toplam geçiş sayısıdır. Eşitliklerde ilk görülme sırası korunur.

## Ne kelime sayılır?

Tarayıcı kelimeleri sayfa diline göre belirler. Sayılar da sayılır. Satır sonu veya ayrı bir noktalama işareti diziyi bitirir; bu nedenle farklı satırlardaki iki anket yanıtı birlikte ifade oluşturmaz. Tarayıcı, kesme işareti gibi iç noktalama işaretlerini kelimenin içinde tutabilir.

Büyük ve küçük harf biçimleri, harf eşleştirmeyi açmadığınız sürece gruplanır. Farklı ekler ayrı kalır. Okuma süresi ve toplam kelime sayıları için [Metin İstatistikleri](/tr/tools/text-statistics/) aracını kullanın. Tek tek kelimeleri görselleştirmek için [Kelime Bulutu Oluşturucuyu](/tr/tools/word-cloud-generator/) deneyin.

Sınır 50.000 UTF-16 kod birimidir; emoji gibi bazı karakterler iki birim sayılır.
