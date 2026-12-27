## Bir kelimeyi veya metin bloğunu tekrarlayın

Metni bir kez girin, toplam kopya sayısını belirleyin ve aralarına ne konacağını seçin. Sonuç yazdıkça güncellenir. `Go`, 3 kopya ve boşluk seçildiğinde `Go Go Go` elde edilir. 1 kopya özgün metni verir. İşlem tarayıcınızda gerçekleşir.

## Hangi ayracı seçmeliyim?

- **Yeni satır** her kopyayı ayrı satıra yerleştirir. Bir hesap tablosu sütununu doldurmak için etiketi tekrarlayın veya satırları numaralamak için [Satır Numarası Ekle](../add-line-numbers/) aracını kullanın.
- **Sekme** tek bir kelimenin kopyalarını hesap tablosunda bir satıra yerleştirir.
- **Yok** kopyaları doğrudan birleştirir. Ayırıcı çizgi oluşturmak için `─` karakterini veya etiketin satıra nasıl sığdığını görmek için bir emojiyi tekrarlayın.
- **Özel** yazdığınız karakterleri aynen kullanır. `A`, 3 kopya ve `|` ayracıyla sonuç `A|A|A` olur.

Girdinin içindeki boşluklar ve satır sonları korunur. Birden çok satırlı blok bütünüyle tekrarlanır. Son kopyadan sonra ayraç eklenmez; bu nedenle girdinin sonundaki boş satır bloklar arasında ek boşluk oluşturabilir.

## Ne kadar metin oluşturabilirim?

Ayraçlar dahil **1 MiB** UTF-8 çıktı sınırı içinde en fazla 100.000 kopya seçin. Örneğin `😀` dört bayt, boşluk ise bir bayt kullanır. Uzun sonuçların önizlemesi kısaltılır. Tüm kopyaları almak için metni kopyalayın veya TXT dosyasını indirin. Farklı sayılardan oluşan bir dizi için [Sayı Listesi Oluşturucu](../number-list-generator/) aracını deneyin.
