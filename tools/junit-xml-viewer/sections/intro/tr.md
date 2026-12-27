## JUnit XML raporu nasıl okunur?

CI işinizden XML çıktısını indirin veya yerel bir test raporu seçin. Örneğin Maven Surefire çoğunlukla `TEST-*.xml` dosyalarını `target/surefire-reports` altında yazar. pytest ile `pytest --junitxml=report.xml` çalıştırıp oluşan dosyayı açın. Her seferinde bir UTF-8 raporu seçin.

Sonuçları filtrelemek için bir durum sayısını seçin. Test adı, sınıf veya takıma göre arayın. Mesajı, yığın izini veya yakalanan çıktıyı incelemek için ayrıntılı bir durumu genişletin. Yalnızca gerekenleri kopyalayın ve paylaşmadan önce günlüklerde gizli bilgiler olup olmadığını kontrol edin.

## Test durumları ne anlama gelir?

Görüntüleyici tek bir `testsuite` veya `testsuites` koleksiyonu altındaki `testcase` öğelerini, iç içe takımlar dahil okur. Örneğin `<failure message="Expected 42"/>` içeren `test_total` adlı durum bir başarısız test sayılır. `0.25` değerindeki `time`, saniyenin dörtte biridir.

- `failure` genellikle sağlanmayan bir doğrulamayı gösterir.
- `error` çoğunlukla beklenmeyen bir istisna veya kurulum sorunudur.
- `skipped` çalıştırılmayan testi işaretler.
- Bu üç alt öğeden hiçbiri olmayan durum başarılı sayılır. Birkaçı varsa öncelik error, ardından failure, sonra skipped olur.

## Toplamlar CI panosundan neden farklı olabilir?

Sayılar takım özniteliklerindeki toplamdan değil, dosyadaki durumlardan gelir. Aynı adlar ayrı sayılır. CI panosu birden fazla dosyayı birleştirebilir veya yeniden denemeleri gruplayabilir. Çalıştırıcıya özgü durum öznitelikleri ve yeniden deneme uzantıları yorumlanmaz. Yalnızca duruma doğrudan eklenen çıktı gösterilir. Sadece takım toplamlarını içeren raporda gösterilecek ayrı sonuç yoktur.

Ayrı bir konsol günlüğünde arama için [metin günlüğü görüntüleyiciyi](/tr/tools/text-log-viewer/) kullanın. XML yapısı için [XML'den JSON'a](/tr/tools/xml-to-json-converter/) aracını kullanın.
