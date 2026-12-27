## Bir elektronik tablo Anki destesine nasıl dönüştürülür?

Excel veya Google Sheets’ten iki sütun kopyalayıp buraya yapıştırın. İlk sütun her kartın önü, ikinci sütun arkası olur. UTF-8 CSV veya TSV dosyası da açabilirsiniz. İlk satır sütun adlarını içeriyorsa atlama seçeneğini seçin.

Örneğin `Capital of Japan?,Tokyo`, Japonya’nın başkentini soran ve Tokyo’yu gösteren bir kart oluşturur. Virgülle ayrılmış bir dosyada virgül içeren alanı `"Paris, France",Europe` örneğindeki gibi çift tırnak içine alın. Bir alanın içinde satır sonu kullanmak için tüm alanı tırnak içine alın. İndirmeden önce önizlemeyi kontrol edin.

## .apkg dosyasını içe aktarın

Desteyi adlandırıp paketi indirin. Anki’de açın veya Anki Desktop’ta **Dosya → İçe Aktar** seçeneğini kullanın. Paket, her veri satırı için bir temel kart içerir. Ön ve arka yüzler zaten eşleştirildiğinden Anki’de ayırıcı seçmeniz gerekmez.

Her yeni indirme ayrı bir not kümesi oluşturur. Aynı içeriğe sahip yeni paketleri içe aktarmak yinelenen kayıtlara yol açabilir. Bu dönüştürücü yalnızca düz metni işler. Medya gömmez, HTML işlemez veya ters kart oluşturmaz. Girdiyi 256 KiB ve 5000 kartla sınırlayın.

Daha büyük bir tablodan iki sütun seçmek için [CSV düzenleyiciyi](../csv-editor/) kullanın. Tarayıcınızda hemen çalışmak için [bilgi kartı oluşturucuyu](../flashcard-maker/) deneyin.
