## Markdown tablosu CSV’ye nasıl dönüştürülür?

Bir README dosyasından, nottan veya sohbet yanıtından aldığınız Markdown kaynak metnini yapıştırın. UTF-8 kodlu bir `.md` dosyası da açabilirsiniz. Belgede birden fazla tablo varsa sütun başlıklarına bakarak istediğiniz tabloyu seçin. Önizlemede en fazla 10 satır gösterilir. Kopyaladığınızda veya indirdiğinizde başlık satırı dahil seçili tablonun tamamını alırsınız.

Bu örnekte iki sütun var. Markdown sözdiziminde iki nokta üst üste işareti miktarları sağa hizalar.

```markdown
| Ürün       | Miktar |
| ---------- | -----: |
| Çay, yeşil |      2 |
| Kahve      |      3 |
```

Hizalama satırı CSV’ye aktarılmaz. İlk ürünün adındaki virgül, çift tırnak içine alınan alanın içinde kalır.

```csv
"Ürün","Miktar"
"Çay, yeşil","2"
"Kahve","3"
```

## Tablo neden görünmüyor veya fazladan sütunlar oluşuyor?

GitHub tarzı, sütunları dikey çizgilerle ayrılmış tablolar kullanın. Başlık satırının altına aynı sayıda sütun içeren bir ayırıcı satır ekleyin. Tablo ile çevresindeki metin arasında boş satır bırakın. Kod bloklarındaki tablolar örnek sayılır. Dönüştürmek için bloğun başındaki ve sonundaki ters tırnakları kaldırın. Web sayfasının görüntülenen hâlinden kopyaladığınız tablolar için [HTML tablosunu CSV’ye dönüştürme aracını](/tr/tools/html-to-csv-converter/) kullanın.

Dikey çizgiyi hücre içinde tutmak için `A \| B` yazın. Satır içi kodda bile dikey çizginin önüne ters eğik çizgi koyun. Dönüştürücü, bağlantıların görünen metnini ve satır içi kodu korur, vurgu işaretlerini kaldırır ve CSV alanlarının içindeki çift tırnakları iki kez yazar.

## Dosyayı e-tabloda açma

İndirilen dosyadaki UTF-8 bayt sırası işareti (BOM), e-tablo uygulamalarının Türkçe karakterleri doğru tanımasına yardımcı olur. Formüle benzeyen değerlerin başına kesme işareti eklenir. Kimlik numaralarının başındaki sıfırları korumak için bunları metin olarak içe aktarın. Değerleri değiştirmek için [CSV düzenleyiciyi](/tr/tools/csv-editor/), CSV’yi yeniden Markdown’a dönüştürmek için [Markdown tablo düzenleyicisini](/tr/tools/markdown-table-editor/) kullanın.
