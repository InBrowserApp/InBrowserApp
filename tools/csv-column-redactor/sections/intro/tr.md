## CSV dosyasındaki sütunlar nasıl gizlenir

Bir UTF-8 dosyası açın veya bir elektronik tablodan hücreleri yapıştırın. İlk satırda benzersiz sütun adları bulunmalıdır. Gizlenecek verileri seçmeden önce ayırıcının beklediğiniz sütunları oluşturduğunu kontrol edin. İşlem bu tarayıcı sekmesinde yapılır.

- **Koru** sütunu ve değerlerini bırakır.
- **Kaldır** başlığı dahil tüm sütunu kaldırır.
- **Maskele** boş olmayan her değeri `***` ile değiştirir. Boş alanlar boş kalır.
- **Kimliklerle değiştir** sütundaki her farklı ve boş olmayan değere sıralı bir kimlik verir. Eşleştirme büyük küçük harf ve boşluklar dahil tam olarak yapılır.

## Müşteri adları olmadan bir örnek paylaşın

İlk sütunda üç sipariş için `Mina`, `Leo` ve `Mina` bulunduğunu varsayın. Bu sütunu kimliklerle değiştirerek `ID-1-1`, `ID-1-2` ve `ID-1-1` elde edin. E-posta sütununu kaldırın ve sipariş numaralarını koruyun. Alıcı müşterinin adını görmeden birinci ve üçüncü siparişleri gruplayabilir.

Kimlikler her sütun için ayrı ayrı ilk görünme sırasına göre atanır. Satırların sırasını değiştirince kimlikler değişebilir. Farklı dışa aktarımlardaki müşterileri eşleştirmek için bunları kullanmayın.

## Paylaşmadan önce sonucu kontrol edin

Tanımlayıcıları değiştirmek takma adlandırmadır. Olağandışı tarihler, konumlar, serbest metin veya tekrarlanan örüntüler kimlikleri yine de ortaya çıkarabilir. Bu araç kişisel verileri otomatik olarak tespit etmez. Başlıkları, korunan her sütunu ve dışa aktarılan dosyanın tamamını kontrol edin. Notlardaki hassas ifadeler için [metin gizleme aracını](../text-redactor/) kullanın.

Sonucu elektronik tabloya uygun sekmeyle ayrılmış metin olarak kopyalayın veya UTF-8 CSV dosyası indirin. Dışa aktarırken olası formüllerin önüne kesme işareti eklenir. Tamamen boş kaynak satırları atlanır. Tek tek hücreleri düzeltmek için [CSV düzenleyicisini](../csv-editor/) kullanın.
