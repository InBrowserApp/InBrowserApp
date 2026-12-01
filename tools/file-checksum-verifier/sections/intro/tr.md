## Dosya sağlama toplamı nasıl doğrulanır?

Kontrol etmek istediğiniz yükleyiciyi, ISO kalıbını, arşivi veya yedeği seçin. Sağlama toplamını yayıncının sürüm sayfasından ya da sağlama toplamı dosyasından kopyalayıp **Yayımlanan sağlama toplamı** alanına yapıştırın ve **Sağlama toplamını doğrula** seçeneğini seçin. Araç algoritmayı algılar ve sağlama toplamını dosyanızın baytlarıyla karşılaştırır. Dosya yüklenmeden cihazınızda okunur.

## Hangi sağlama toplamı biçimlerini yapıştırabilirim?

Araç onaltılık MD5, SHA-1, SHA-256, SHA-384 ve SHA-512 değerlerini büyük veya küçük harfle kabul eder. `SHA256 (release.zip) = …` gibi bir satırı ya da `sha256sum` çıktısındaki özeti ve dosya adını da yapıştırabilirsiniz. `SHA256SUMS` gibi bir liste yapıştırırsanız araç seçilen dosya adına ait kaydı arar. İndirilen dosyayı yeniden adlandırdıysanız yalnızca özgün satırını yapıştırın.

## Sağlama toplamlarının eşleşmesi ne anlama gelir?

Eşleşme, dosyanın girdiğiniz referansla aynı özet değerini ürettiğini doğrular. İndirmeleri doğrularken referansı yayıncıdan alın ve varsa SHA-256 veya daha güçlü bir algoritmayı tercih edin. MD5 ve SHA-1 eski dosyaları mevcut kayıtlarla karşılaştırmak için yararlıdır. Yayıncı sağlama toplamlarını imzalıyorsa referansın kaynağını doğrulamak için imzayı kontrol edin. [Ubuntu indirme doğrulama kılavuzu](https://ubuntu.com/tutorials/how-to-verify-ubuntu), imza ve sağlama toplamı kontrollerinin birlikte nasıl çalıştığını gösterir.

## Sağlama toplamları neden eşleşmiyor?

Referansın aynı sürüm, işletim sistemi ve mimariye ait olduğundan emin olun. Dosyayı ayıklamadan veya düzenlemeden önce, indirildiği haliyle karşılaştırın. Referans doğruysa dosyayı yayıncıdan yeniden indirip kontrolü tekrarlayın. Yeniden eşleşmiyorsa indirilen baytlar hâlâ referanstan farklıdır.
