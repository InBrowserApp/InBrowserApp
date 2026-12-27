## Google Keep notlarını Google Takeout ile dışa aktarın

Google Takeout içinde tüm ürünlerin seçimini kaldırın, Keep’i seçin ve ZIP dışa aktarımı isteyin. Arşivi indirip burada açın. Çıkarılan Keep klasöründen ayrı JSON dosyaları da seçebilirsiniz. Notlarınızda görsel veya ses kaydı varsa ZIP en iyi seçimdir.

Bir notu kontrol etmek için başlığa göre arayın, ardından Markdown metnini kopyalayın veya tek bir `.md` dosyası indirin. Tüm grup için ZIP indirin. Arama yalnızca önizlemeyi değiştirir. Dosyalar tarayıcınızda yerel olarak işlenir.

## Markdown içeriği

Aynı başlığa sahip notların ayrı kalması için her nota numaralı bir dosya adı verilir. Başlık bir üst başlığa dönüşür. İşaretli öğe `- [x] Hazırla`, işaretsiz öğe ise `- [ ] Hazırla` olur. Kontrol listesi JSON dışa aktarımındaki sırasını korur. Etiketler, UTC olarak mevcut tarihler ve sabitlenmiş veya arşivlenmiş durumu YAML ön bilgisinde yer alır.

Arşivlenmiş notlar dahil edilir. Çöp kutusundaki notlar ve okunamayan kayıtlar atlanır. Dönüştürücü düz metni ve kontrol listesi verilerini kullanır. Zengin biçimlendirme, hatırlatıcılar, ortak çalışanlar ve paylaşım izinleri aktarılmaz.

## Dosyaları Obsidian’a taşıyın

İndirdiğiniz ZIP dosyasını kasanızdaki bir klasöre çıkarın. Göreli bağlantıların çalışması için `media` klasörünü Markdown dosyalarının yanında tutun. Desteklenen görseller ve ses kayıtları arşivde notlarıyla aynı klasörde bulunmalıdır. Tek başına bir JSON dosyası eklerin içeriğini değil, onlara yapılan başvuruları içerir.

Orijinalleri silmeden önce sayıları kontrol edin. Eksik ekleri Takeout dışa aktarımınızın diğer bölümlerinde arayın. Klasörleri yeniden düzenledikten sonra [Markdown yerel bağlantı denetleyicisini](../markdown-local-link-checker/) veya bir notu incelemek için [Markdown önizleyicisini](../markdown-previewer/) kullanabilirsiniz.
