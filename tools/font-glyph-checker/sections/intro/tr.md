## Yazı tipini kullanacağınız metinle kontrol edin

Baskı provasını onaylamadan veya web yazı tipini yayımlamadan önce eksik Çince karakterleri, Japonca kana işaretlerini, aksan işaretlerini ve simgeleri bulun. Bir TTF, OTF, WOFF veya WOFF2 dosyası açıp metnin son hâlini yapıştırın. Araç yazı tipini ve metni tarayıcınızda okur.

## Eksik karakterleri bulun ve kopyalayın

**Yazı tipi dosyası seç** düğmesiyle teslim edilecek yazı tipi dosyasını açın. Örneğin sitenizin kullandığı WOFF2 alt kümesini seçebilirsiniz. Metninizi **Kontrol edilecek metin** alanına yapıştırın veya farklı yazı sistemlerini ve simgeleri denemek için **Örnek metin ekle** seçeneğini kullanın.

Her eksik karakter, Unicode kod noktası ve metinde kaç kez geçtiğiyle birlikte bir kez listelenir. Başka bir yazı tipini kontrol etmek veya listeyi tasarımcıyla paylaşmak için **Eksik karakterleri kopyala** düğmesini kullanın. Örneğin `漢` iki kez geçiyorsa ve yazı tipinde bu karaktere karşılık gelen bir glif yoksa sonuçta `U+6F22` kod noktası ve karakterin iki kez geçtiği gösterilir.

## Karakter desteğini ve yedek yazı tiplerini değerlendirin

Araç, seçilen yazı tipinin karakter eşleme tablosunda Unicode kod noktalarını arar. Boşluklar, denetim karakterleri ve varyasyon seçicileri gibi varsayılan olarak yok sayılan karakterler atlanır. Birleştirici aksan işareti metinde ayrı olarak yer aldığında kendi kod noktasıyla kontrol edilir.

Bir tarayıcı veya düzenleyici, eksik bir karakteri yedek yazı tipiyle gösterebilir. Bu eksikleri rapordan bulun. Ardından ligatürleri, emoji dizilerini, varyasyonları ve diğer glif biçimlendirme etkilerini görmek için son yerleşimdeki provayı inceleyin.
