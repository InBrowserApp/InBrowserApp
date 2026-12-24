## CSV’den pivot tablo nasıl oluşturulur?

Başlık satırı dahil Excel veya Google Sheets hücrelerini yapıştırın ya da UTF-8 CSV veya TSV dosyası açın. Her sütuna farklı bir ad verin. Sütunlar yanlış görünüyorsa ayırıcıyı açıkça seçin. Çalışma kitabı kullanmak için önce [sayfayı CSV olarak dışa aktarın](/tr/tools/spreadsheet-data-export/).

Bir satış raporu için satırlarda **Bölge**, sütunlarda **Ürün** seçin. **Toplam** seçip değer olarak **Miktar** kullanın. Kuzey bölgesinde 2 ve 5 birimlik iki çay ve 3 birimlik bir kahve siparişi varsa satırda çay için 7, kahve için 3 ve toplam 10 görünür. Üç siparişi saymak için **Satırları say** seçin. Bölge başına bir sonuç için sütunları boş bırakın.

## Toplamlar ve boş hücreler nasıl çalışır?

Her toplam özgün kayıtları kullanır. Örneğin 2 ve 4 değerli bir grup ile yalnızca 12 değerli bir grubun genel ortalaması `(2 + 4 + 12) / 3` ile hesaplanan **6**’dır. İki grup ortalamasının ortalaması yanlış olarak 7,5 verir.

Satır sayıları boş değerli kayıtları içerir. Toplam, ortalama, minimum ve maksimum boş değerleri atlar. Boş sonuç katkıda bulunan kayıt olmadığı anlamına gelir. Sıfır hesaplanmış bir sonuçtur. Boş grup etiketleri kendi grubunu oluşturur. Etiketlerde büyük küçük harf önemlidir ve gruplar ilk görülme sırasıyla görünür.

## Özeti kopyalayın veya indirin

Sayılarınızın kullandığı ondalık nokta veya virgülü seçin. Önce binlik ayırıcıları, para simgelerini ve birimleri kaldırın. Ortalamalar 12 anlamlı basamağa yuvarlanır. Tabloyu elektronik tablo için sekmeyle ayrılmış metin olarak kopyalayın veya UTF-8 CSV indirin. Dışa aktarma formül içermeyen değerler içerir. Formül başlatabilecek etiketlerin başına kesme işareti eklenir.

Verileriniz bu tarayıcıda kalır. Girdi sınırı 256 KiB, 100 sütun ve 50.000 hücredir. Çok fazla grup varsa daha az ayrıntılı alan deneyin veya verileri [CSV düzenleyicide](/tr/tools/csv-editor/) filtreleyin.
