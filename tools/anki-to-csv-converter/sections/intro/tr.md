## Anki destesini e-tabloda açma

Notları önizlemek için bir **Anki destesi (.apkg)** seçin. CSV dosyasını indirip Excel, Google E-Tablolar veya LibreOffice Calc’ta içe aktarın. Karakter kodlaması olarak UTF-8’i, ayırıcı olarak virgülü seçin. Baştaki sıfırları korumak ve değerlerin otomatik olarak tarihe dönüştürülmesini önlemek için içe aktarırken sütun biçimini metin olarak ayarlayın.

Dönüştürücü varsayılan olarak HTML’den okunabilir metni çıkarır. Örneğin `<b>Paris</b>` ifadesi **Paris** olur. Kayıtlı HTML kodunu saklamak için **HTML etiketlerini koru** seçeneğini işaretleyin. Her iki modda da dış bağlantılar açılmaz ve görseller indirilmez.

## Satır sayısı neden kart sayısından az olabilir?

Anki bilgileri notlarda saklar ve şablonlardan kartlar oluşturur. **Paris** ve **Fransa** bilgilerini içeren tek bir nottan iki yönde de çalışmak için iki kart oluşturulabilir. Bu not CSV’ye yine tek satır olarak aktarılır.

CSV’de alanlar kayıt sırasına göre `Field 1`, `Field 2` gibi başlıklarla gösterilir. Son sütunun başlığı `Tags` olur. İlk iki alan genellikle kartın ön ve arka yüzüne karşılık gelir, ancak özel not türlerinde farklı alanlar kullanılabilir. Kısa satırlar boş hücrelerle tamamlanır. Etiketler boşlukla ayrılır. Boşluk doldurma işaretleri metinde kalır. E-tablo uygulamasının formül olarak yorumlayabileceği hücrelerin başına tek tırnak eklenir.

## CSV’ye neler dahil edilir?

Dönüştürücü hem güncel hem de eski biçimlerdeki deste paketlerini okur. Medya dosyaları, kart şablonları, kartların hangi desteye ait olduğu ve tekrar geçmişi CSV’ye aktarılmaz. Alanlarda ses dosyası adları gibi medya bilgileri kalabilir. Özgün desteyi yedek olarak saklayın.

Dosya boyutu en fazla 200 MiB, sıkıştırması açılmış veritabanı en fazla 32 MiB ve not sayısı en fazla 50.000 olabilir. Çok büyük bir not veya çok fazla sütunu olan bir tablo da sınırları aşabilir. Gerekirse daha küçük desteleri medya dosyalarını dahil etmeden tek tek dışa aktarın.

Sütun adlarını değiştirmek için [CSV düzenleyiciyi](../csv-editor/) kullanın veya çift taraflı kartlardan oluşan yeni bir deste oluşturmak için [CSV’yi Anki’ye dönüştürün](../csv-to-anki-converter/).
