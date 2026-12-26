## İki sütun satır satır nasıl birleştirilir?

Listeleri aynı sırayla ayrı sütunlara yapıştırın. Bir listenin ilk satırı diğerinin ilk satırıyla, ikinci satırı ikinciyle birleşir ve bu şekilde devam eder. Elektronik tablo formülü kullanmadan adları e-posta adresleriyle eşleştirebilir, ad ve soyadları birleştirebilir veya ürün kodlarına etiket ekleyebilirsiniz.

Örneğin ürün kodlarını ve etiketleri ayrı sütunlara yapıştırın. **Özel** seçeneğini seçip kısa çizginin iki yanında birer boşluk olacak şekilde `-` girin.

| Birinci sütun | İkinci sütun | Birleştirilmiş metin |
| ------------- | ------------ | -------------------- |
| A01           | Blue         | A01 - Blue           |
| A02           |              | A02 -                |
| A03           | Red          | A03 - Red            |

Boş satır, `Red` değerinin `A03` ile eşleşmesini sağlar. İkinci sonuç da sonundaki boşluk dahil ayraçla biter.

## Listelerin uzunlukları farklıysa ne olur?

Çıktıdaki satır sayısını uzun liste belirler. Eksik öğeler boş kalır ve ayraç her satırda bulunur. Sütunun sonundaki tek bir satır sonu son satırı bitirir; sonraki her satır sonu boş bir satır ekler. Boşluklar ve yinelenen öğeler korunur.

Sonucu elektronik tabloda iki sütuna yapıştırmak için **Sekme**, adlar için **Boşluk**, kod parçalarını doğrudan birleştirmek için **Yok** seçin. Sıralamayı tersine çevirmek için **Sütunları değiştir** seçeneğini kullanın. Sonucu kopyalayın veya UTF-8 metin dosyası olarak indirin. Değerler düz metindir; bu nedenle güvenilir olmayan verileri formülleri hesaplayan bir elektronik tabloya yapıştırmadan önce kontrol edin.

## Satır sırası farklıysa

Listeler farklı sıralanmışsa ürün kimliği gibi eşleşen bir sütuna göre [CSV dosyalarını birleştirin](../join-csv-files/). Her öğeyi olası her seçenekle eşleştirmek için [liste kombinasyonu oluşturucuyu](../list-combination-generator/) kullanın. Belgeleri bütün olarak art arda eklemek için [metin dosyalarını birleştirin](../merge-text-files/).
