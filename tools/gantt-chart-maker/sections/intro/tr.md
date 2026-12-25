## Elektronik tablodan Gantt şeması nasıl oluşturulur?

Görev adını, başlangıç tarihini ve bitiş tarihini üç ayrı sütuna yazın. İlerlemeyi de izliyorsanız ilerleme yüzdesi için dördüncü bir sütun ekleyin. Her iki tarih sütununda da `YYYY-MM-DD` biçimini kullanın. Başlık satırı dışındaki satırları kopyalayıp **Görevler** alanına yapıştırın. Satırları elle de girebilir, alanları virgülle ayırabilirsiniz. Görev adında virgül varsa adı çift tırnak içine alın.

Örneğin `Tasarım,2026-05-06,2026-05-12,80` satırı, yedi günlük bir çubukla işin %80’inin tamamlandığını gösterir. Örnek planda geliştirme 9 Mayıs’ta başlar. Tasarım ve geliştirme 9–12 Mayıs arasında dört gün boyunca birlikte yürütülür. Yayına alma görevinin başlangıç ve bitiş tarihi 21 Mayıs olduğundan bu görev bir gün sürer.

## Gantt grafiğindeki tarihler ve ilerleme nasıl okunur?

Her satır bir görevi gösterir. Zaman soldan sağa ilerler. Çubuk, ilk ve son gün dâhil olmak üzere planlanan süreyi kapsar. Koyu bölüm tamamlanan işi gösterir. İlerleme yüzdesini bilmiyorsanız alanı boş bırakın. Henüz başlamayan bir görev için 0 girin.

Görevler girdiğiniz sırada kalır. Hafta sonları ve tatiller takvime dâhildir. İş günlerini ayrıca hesaplamak için [İş Günü Hesaplayıcı](/tools/business-days-calculator/) aracını kullanın. Bir tarihi değiştirmek yalnızca o satırı etkiler. Görevler arasında bağımlılıklar varsa [Mermaid Önizleyici](/tools/mermaid-previewer/) ile bir Gantt şeması hazırlayabilirsiniz.

## Proje planını paylaşma

Sunum için PNG indirin veya görseli kopyalayıp bir rapora yapıştırın. SVG, baskı için boyutunu değiştirdiğinizde netliğini korur. Her iki biçimde de başlık, görev adları ve tarihler yer alır. Paylaşmadan önce grafikte gizli bilgi olup olmadığını kontrol edin. Şema tarayıcınızda yerel olarak oluşturulur.

Büyük projeleri her biri en fazla 50 görev ve 366 takvim günü içeren aşamalara ayırın. Satırları [CSV Düzenleyici](/tools/csv-editor/) ile hazırlayabilirsiniz.
