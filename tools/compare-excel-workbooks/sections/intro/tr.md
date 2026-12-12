## İki Excel çalışma kitabı nasıl karşılaştırılır?

Eski dosyayı **Orijinal çalışma kitabı**, yeni sürümü **Güncellenmiş çalışma kitabı** altında seçin. Karşılaştırma otomatik olarak başlar. Gizli sayfalar dahil aynı adlı çalışma sayfalarını inceler ve aynı adresteki hücreleri karşılaştırır. XLSX ve XLSM dosyalarını yüklemeden kullanabilirsiniz.

Raporu çalışma sayfasına veya değişiklik türüne göre filtreleyin. Geçerli filtrelerin dışında kalanlar dahil tüm farkları dışa aktarmak için **CSV raporunun tamamını indir** seçeneğini seçin. CSV, formülleri kayıtlı değerlerden ayırır ve elektronik tabloların formül metnini metin olarak okuması için başına kesme işareti ekler.

## Toplam aynı olsa bile formül değişikliğini bulma

Bütçe örneğini deneyin. `Budget!B4` hücresinde orijinal formül `=SUM(B2:B3)`, güncellenmiş formül ise `=B2+B3` şeklindedir. İkisi de `1500` sonucunu verir, ancak formül değişmiştir. Formül aynı kalıp kayıtlı sonucu değişirse raporda değer değişikliği listelenir. Her iki değişikliği içeren bir hücre, formül değişikliği olarak bir kez sayılır.

Excel dosyaları son hesaplamadan kaydedilmiş bir sonuç içerebilir. Bu araç formülleri yeniden hesaplamadan o sonucu okur. Sonuç eksik veya güncel değilse yeniden karşılaştırmadan önce çalışma kitaplarını Excel'de yeniden hesaplayıp kaydedin. Excel bir hücre aralığı için formülü bir kez sakladığında, formül içindeki `"Q1"` gibi metinler hücre başvurusuyla karıştırılabilir. Bu paylaşılan formüllerdeki beklenmeyen değişiklikleri Excel’de kontrol edin.

## Satırlar veya çalışma sayfaları taşınırsa ne olur?

Çalışma sayfalarının sırası önemli değildir. Adı değiştirilen bir sayfa, kaldırılmış ve eklenmiş bir sayfa olarak görünür. Her biri bir kez listelenir. Araç yalnızca her iki dosyada da bulunan sayfalardaki hücreleri karşılaştırır. Satır eklemek birçok adresi değiştirebilir. Her dosyada farklı sıralanmış bir tablonun kayıtlarını kimliğe göre eşleştirmek için [Excel ve CSV Dosyalarını Karşılaştır](../compare-excel-csv/) aracını kullanın.

## Karşılaştırma neleri kapsar?

Rapor, sayılar ve metin dahil saklanan değerleri ve türlerini, ayrıca formül ifadelerini karşılaştırır. Önizlemede tırnak işaretleri metni sayılardan ayırır. Tarihler temel Excel seri numaraları olarak görünür. Biçimlendirme, grafikler, yorumlar, makrolar, sayfa görünürlüğü ve yerleşim değişiklikleri karşılaştırma dışındadır. Parola korumalı dosyaların önce kilidi açılmalıdır. Yerleşimi incelemek için sürümlerden birini [XLSX Görüntüleyici](../xlsx-viewer/) ile açın.
