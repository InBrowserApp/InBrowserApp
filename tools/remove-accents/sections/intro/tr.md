## Latin harflerinden aksan işaretleri nasıl kaldırılır?

Bir liste veya paragraf yapıştırın ve sonucu kopyalayın. Örneğin `Crème brûlée, São Paulo, Hà Nội`, `Creme brulee, Sao Paulo, Ha Noi` olur. Büyük ve küçük harfler, noktalama işaretleri ve satır sonları korunur. Dönüştürme tarayıcınızda yapılır.

Bu işlem, elektronik tablolar arasında adları eşleştirmenize veya aksan işaretlerini yok sayan bir sistem için arama terimleri hazırlamanıza yardımcı olabilir. Görüntülemek için özgün yazımı saklayın. İspanyolcadaki `año` ve `ano` gibi farklı sözcükler aynı hale gelebilir; bu nedenle kayıtları birleştirmeden önce eşleşmeleri kontrol edin.

## Bazı harfler neden değişmeden kalır?

`ø` ve `ł` gibi harfler Unicode'da bir temel harfe ve aksan işaretine ayrışmaz. `Łódź` ifadesini `Lodz`, `Straße` ifadesini `Strasse` yapmak için ek değiştirmeleri açın. Bu seçenek, uygun yerlerde büyük harf biçimleri dahil aşağıdaki yaklaşık karşılıkları kullanır.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Bu değiştirmeler ASCII çıktısını garanti etmez. Diğer yazı sistemleri ve emojiler değişmeden kalır. Ayırıcılar içeren küçük harfli bir URL bölümü için [Slug Oluşturucu](../slug-generator/) kullanın.

## Aynı görünen iki aksan işareti neden farklı saklanabilir?

`é` harfi tek bir karakter veya ardından birleşen bir akut aksan gelen `e` olabilir. Araç, Latin harflerindeki işaretleri ayırıp her iki yazımda da kaldırmak için Unicode kanonik ayrıştırmasını kullanır. Aksan işaretlerini kaybetmeden kod noktalarını karşılaştırmak için [Unicode Normalleştirici](../unicode-normalizer/) aracını deneyin.
