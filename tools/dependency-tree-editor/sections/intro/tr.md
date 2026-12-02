## Bir tümcenin bağımlılık ağacını çizin

Örnekle başlayın veya noktalama işaretleri de dahil olmak üzere her birimi boşlukla ayırarak bir tümce girin. Yeni bir etiketleme başlatmak için **Birimleri kullan** seçeneğine tıklayın. Her satır bir birimi temsil eder. Ok, baş ögeden ona bağlı birime uzanır ve aralarındaki ilişkinin adını gösterir. Satırları düzenledikçe ağaç güncellenir.

## Baş ögeyi ve bağımlılık ilişkisini seçin

`She reads books .` örneğinde `reads` köktür. `She` için baş öge olarak `reads` seçin ve özne ilişkisi için `nsubj` yazın. `books` için baş öge olarak `reads` seçin ve nesne ilişkisi için `obj` yazın. Noktalama işaretleri için `punct` kullanın. Tam bir temel bağımlılık ağacında tek bir kök vardır. Diğer tüm birimler bir baş öge zinciri üzerinden bu köke bağlanır.

## Bağımlılık ağacını CoNLL-U veya SVG olarak kullanın

Etiketlenmiş bir tümceyi yapıştırmak için **CoNLL-U içe aktar** seçeneğini kullanın. Düzenleyici, sözcük satırlarındaki `HEAD` ve `DEPREL` sütunlarını günceller ve diğer alanlarla açıklama satırlarını indirilen dosyada korur. Tamamlanan etiketlemeyi yeniden kullanmak için **CoNLL-U indir**, diyagramı bir çalışma kâğıdına, slayta veya belgeye eklemek için **SVG indir** seçeneğini kullanın. On sütun ve anlamları için [Universal Dependencies biçim kılavuzuna](https://universaldependencies.org/format.html) bakın.
