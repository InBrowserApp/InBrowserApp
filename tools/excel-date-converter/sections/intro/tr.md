## Excel tarihim neden sayıya dönüştü?

Excel tarihleri gün sayısı olarak saklar. CSV dışa aktarımı veya sayı olarak biçimlendirilmiş bir hücre bu değeri gösterebilir. Sayıları tarihe, tarihleri seri numarasına dönüştürmek için bir sütun yapıştırın ve sonuçları çalışma sayfanıza kopyalayın. Sütun hizalaması için boş satırlar korunur ve veriler tarayıcınızda kalır.

**1900** sisteminde `40729`, `2011-07-05` anlamına gelir. Ondalık kısım saati belirtir; `40729,5`, `2011-07-05 12:00:00` değeridir. Ters yönde `2011-07-05 06:00`, `40729,25` verir. Saatler en yakın saniyeye yuvarlanır ve saat dilimi ayarlaması yapılmaz.

## Hangi tarih sistemini seçmeliyim?

Çoğu çalışma kitabı, `1` değerinin `1900-01-01` olduğu **1900** sistemini kullanır. Bazı eski Mac çalışma kitapları, `0` değerinin `1904-01-01` olduğu **1904** sistemini kullanır. Aynı tarihin seri numaraları arasında **1.462 gün** fark vardır. Örneğin `2011-07-05`, 1904 sisteminde `39267` değeridir. Tarihler yaklaşık dört yıl farklıysa verileri değiştirmeden önce çalışma kitabı ayarını kontrol edin.

Eski hesap tablosu yazılımlarıyla uyumluluk için Excel, 1900 yılında gerçekte olmayan bir artık gün sayar. `59` 28 Şubat, `61` ise 1 Marttır. Dönüştürücü yanlış bir tarih döndürmek yerine `60` gününü işaretler.

## Tarihleri Excel’e nasıl geri yapıştırırım?

Belirsizliği önlemek için yıl-ay-gün sırasını kullanın. Sayıları binlik ayırıcı olmadan girin; ondalık ayırıcı olarak virgül veya nokta kullanabilirsiniz. Seri numaralarını tarih veya saat olarak görüntülemek için hedef hücreleri **Tarih** veya **Saat** olarak biçimlendirin. Dönüştürülen tarih metinlerini aynen korumak için yapıştırmadan önce hedefi **Metin** olarak biçimlendirin.

1970 yılından bu yana geçen saniyeler için [Unix zaman damgası dönüştürücüsünü](/tools/unix-timestamp-converter/) kullanın. Özgün hücre biçimlendirmesini incelemek için çalışma kitabını [Excel görüntüleyicide](/tools/xlsx-viewer/) açın.
