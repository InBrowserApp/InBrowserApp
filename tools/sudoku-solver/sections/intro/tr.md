## Çözümü görmeden Sudoku nasıl kontrol edilir?

Bir hücre seçin ve ekrandaki sayı tuşlarını veya klavyeyi kullanarak bir rakam girin. Ok tuşlarıyla hücreler arasında geçiş yapabilir, Backspace veya Delete tuşuyla rakamı silebilirsiniz. Bulmacanın tek bir çözümü olup olmadığını öğrenmek için **Kontrol et** düğmesine basın. Girdiğiniz tablo değişmez.

Tek bir ipucu istiyorsanız boş bir hücre seçip **Bir hücreyi aç** düğmesine basın. Seçtiğiniz hücre doluysa çözücü bir sonraki boş hücreyi kullanır. Çözümün tamamını görmek için **Sudokuyu çöz** düğmesine basın. Her iki işlemden sonra da başlangıçtaki tabloya dönebilirsiniz.

## Sudoku tablosunu metin olarak yapıştırma

81 karakterlik tek bir satır veya her biri dokuz karakterden oluşan dokuz satır kullanın. Sol üst köşeden başlayıp her satırı soldan sağa okuyun. Boş hücreler için `0` veya `.` kullanın. Boşluklar ve satır sonları dikkate alınmaz. Örneğin `53..7....` ile `530070000` aynı ilk satırı gösterir.

Yüklediğiniz tablo mevcut bulmacanın yerini alır. Çözümü dokuz satırdan oluşan bir sayı tablosu olarak kopyalayabilirsiniz.

## Sonuçlar ne anlama gelir?

Klasik Sudokuda 1’den 9’a kadar her rakam her satırda, sütunda ve 3×3 blokta yalnızca bir kez yer alır. Aynı rakamın tekrarlanması doğrudan bir çelişkidir. Belirgin bir tekrar olmasa bile bulmacanın çözümü olmayabilir. Bir çelişkiyle karşılaşırsanız girdiğiniz rakamları özgün bulmacayla karşılaştırın.

Tek çözüm varsa her boş hücreye, tablonun doğru şekilde tamamlanmasını sağlayan yalnızca bir rakam yazılabilir. Birden fazla çözüm varsa çözücü tabloyu değiştirmez. Bulmacayı girerken bir ipucunu atlayıp atlamadığınızı kontrol edin.

Çözücü farklı yerleşimleri dener ve ikinci çözümü bulunca durur. Zor bulmacaların sayfayı kilitlemesini önlemek için arama sınırlıdır. Sınıra ulaşılırsa sonuç belirsiz kalır. Çözücü tarayıcınızda çalışır ve yalnızca klasik kuralları uygular. Çapraz Sudoku kuralları veya Killer Sudoku kafeslerindeki toplam koşulları hesaba katılmaz.
