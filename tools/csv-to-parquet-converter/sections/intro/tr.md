## CSV, Parquet biçimine nasıl dönüştürülür?

UTF-8 kodlu bir CSV dosyasını sürükleyip bırakın veya **CSV dosyası seç** düğmesine tıklayın. Dönüştürücü virgül, noktalı virgül, sekme ve dikey çizgi gibi yaygın ayırıcıları algılar. Gerekirse ayırıcıyı menüden değiştirin. İlk satırı sütun adları olarak kullanmak için başlık seçeneğini açık bırakın. İlk satır veri içeriyorsa seçeneği kapatın. Kendi verilerinizi açmadan dönüştürmeyi görmek için örnek dosyayı deneyin.

Sütun türlerini ve örnek değerleri inceleyip **Parquet dosyasını indir** düğmesine tıklayın. İndirilen Apache Parquet dosyası Snappy ile sıkıştırılır. Dosyayı DuckDB ile sorgulayabilir veya Python’da pandas ve PyArrow ile okuyabilirsiniz. Parquet verileri sütunlara göre saklar, böylece analiz motorları yalnızca sorguda gereken sütunları okuyabilir.

## Sütun türleri ve baştaki sıfırlar

CSV, değerleri metin olarak saklar. Dönüştürücü tüm veri satırlarını inceler ve her sütun için metin, işaretli 64 bit tam sayı, çift duyarlıklı sayı, mantıksal değer (`true` veya `false`) ya da ISO biçiminde takvim tarihi (`YYYY-MM-DD`) türlerinden birini önerir. Boş alanlar ve eksik hücreler null olur. Bir sütunun türünü Metin olarak değiştirebilir veya değerlerine uyan başka bir türü seçebilirsiniz.

Başında sıfır bulunan rakam dizileri varsayılan olarak Metin türünde tutulur. Posta kodları, ürün kodları ve müşteri kimlikleri için bu türü koruyun, böylece `00123` değeri `00123` olarak kalır. Tam sayı türü bu değeri `123` olarak saklar. Çift duyarlıklı sayılar ondalık değerleri yuvarlayabilir. Tam yazımı korumak istiyorsanız Metin türünü kullanın.

## Yerel işleme ve Parquet dosyasını yeniden CSV’ye dönüştürme

Dosya, tarayıcınızdaki bir arka plan işlemiyle okunur ve dönüştürülür. Sunucuya hiçbir veri yüklenmez. İşlenebilecek en büyük dosya boyutu, tarayıcının kullanabileceği belleğe bağlıdır. Çıktı şemasını incelemek, satırlara göz atmak veya tüm Parquet dosyasını CSV olarak dışa aktarmak için bağlantıdaki Parquet Görüntüleyici’yi kullanın.
