## Bir web sayfasından tablo çıkarın

Tabloyu tarayıcınızda kopyalayıp kaynak kutusuna yapıştırın. Panoda HTML varsa dönüştürücü bu işaretlemeyi kullanır. Yalnızca düz metin görüyorsanız sayfa kaynağındaki `<table>` öğesini kopyalayın veya kaydedilmiş bir UTF-8 HTML dosyası açın. Tek başına web adresi sayfayı yüklemez.

Birden fazla tablo varsa birini seçin. Önizleme en fazla 10 satır gösterir. Başlık satırları dahil seçili tablonun tamamını almak için kopyalayın veya indirin. İndirilen dosya, elektronik tabloların diğer dillerdeki metni tanımasına yardımcı olmak için UTF-8 bayt sırası işareti içerir.

## Tablo hücreleri CSV alanlarına nasıl dönüşür?

Her `<tr>` bir satır olur. `Çay, yeşil` içeren bir hücre ve ardından `2` miktarı, `"Çay, yeşil","2"` olur. Bir değerin içindeki çift tırnaklar iki kez yazılır. `<br>` kaynaklı satır sonları tırnak içindeki alanda kalır. Tek tek değerleri incelemek veya değiştirmek için [CSV düzenleyiciyi](/tr/tools/csv-editor/) kullanın.

Birleştirilmiş hücrenin metni sol üst konumda kalır. `rowspan` veya `colspan` kapsamındaki diğer konumlar boştur. Kısa satırlar boş alanlarla tamamlanır. İç içe tablolar ayrı listelenir ve metinleri üst tablodan çıkarılır.

## Neler dışa aktarılır?

Dönüştürücü HTML yapısını yerel olarak okur. Komut dosyası çalıştırmaz, görsel getirmez veya CSS uygulamaz. `hidden` özniteliği olan öğeleri atlar. Bağlantıların metni alınır. Renkler, formüller ve etkileşimli kontroller yeniden üretilmez.

Elektronik tablo formülüne benzeyen değerlerin başına kesme işareti eklenir. Güvenilmeyen verileri açmadan önce kontrol edin ve baştaki sıfırları korumak için tanımlayıcıları metin olarak içe aktarın. Ters dönüşüm için [CSV’den HTML tablosuna dönüştürücüyü](/tr/tools/csv-to-html-table-converter/) kullanın.
