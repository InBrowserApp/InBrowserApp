## Formülden doğruluk tablosu oluşturun

A’dan Z’ye tek harflerle bir ifade girin. Büyük ve küçük harfler aynı değişkeni temsil eder. Oluşturucu tüm birleşimleri alfabetik sütun sırasıyla listeler; yanlış için `0`, doğru için `1` kullanır. n farklı değişken için 2ⁿ satır vardır; üç değişken sekiz satır verir.

Örneğin `P → Q` yalnızca P doğru ve Q yanlışken yanlıştır. `(P → Q) ↔ (¬P ∨ Q)` örneğini yükleyin. İki taraf her satırda eşleştiğinden sonuç daima doğrudur. Karşılaştırmak için ara sütunları gösterin. Görünen sütunları elektronik tabloya yapıştırmak için sekmeyle ayrılmış metin olarak kopyalayın.

## Mantık işleçleri ve değerlendirme sırası

Simge düğmelerini veya aşağıda en yüksekten en düşüğe öncelikle sıralanan kısayolları kullanın.

- **Değil** — `¬`, `!`, `~` veya `NOT` doğruluk değerini tersine çevirir.
- **Ve** — `∧`, `&`, `&&` veya `AND` iki girdinin de doğru olmasını gerektirir.
- **Özel veya** — `⊕`, `^` veya `XOR` girdiler farklıysa doğrudur.
- **Veya** — `∨`, `|`, `||` veya `OR` en az bir doğru girdi gerektirir.
- **Gerektirme** — `→`, `->` veya `=>` yalnızca öncül doğru ve sonuç yanlışken yanlıştır.
- **Denklik** — `↔`, `<->`, `<=>` veya `IFF` iki değer eşleştiğinde doğrudur.

Parantezler sırayı değiştirir. Gerektirme sağdan gruplanır: `P → Q → R`, `P → (Q → R)` anlamına gelir. Sözcük işleçlerini harflerden boşlukla ayırın. `AB` yerine `A AND B` yazın.

## Sonucu okuyun

`P ∨ ¬P` gibi bir **totoloji** her zaman doğrudur. `P ∧ ¬P` gibi bir **çelişki** her zaman yanlıştır. `P ⊕ Q` gibi bir **olumsallık** hem doğru hem yanlış satırlar içerir.

Çıktı değerleriniz varsa ve daha basit bir ifade istiyorsanız [Karnaugh haritası çözücüyü](/tr/tools/karnaugh-map-solver/) kullanın. Kapı ve anahtarlarla devre denemek için [mantık devresi simülatörünü](/tr/tools/logic-circuit-simulator/) deneyin.
