## lcov.info raporu nasıl okunur?

Yerel test çalışmasından veya CI çıktısından LCOV metin dosyasını açın. Örneğin Istanbul kullanan bir JavaScript projesi dosyayı `coverage/lcov.info` konumuna yazabilir. Görüntüleyici kaynak dosyaları getirmeden raporu tarayıcınızda okur. Yol arayın veya yalnızca kapsanmayan satırlı dosyaları gösterin. Satır numaralarını inceleme yorumuna kopyalayın ve eşleşen revizyonu editörünüzde açın.

## Hangi satır kapsanmış sayılır?

`SF:` kaydı bir kaynak dosyasını başlatır. `DA:5,0` içinde ilk sayı satır numarası, ikincisi yürütülme sayısıdır. 5. satır hiç çalışmamıştır. Pozitif sayı, test binlerce kez çalıştırsa bile satırı bir kez kapsar. `5-6, 9` aralığı 5, 6 ve 9. satırların kaçırıldığını gösterir.

Örnek üç dosyada sırasıyla 6 satırdan 3'ünü, 4'ten 3'ünü ve 2'den 2'sini kapsar. Genel kapsam 8 ÷ 12 ≈ %66,67'dir. Bildirilen her satır eşit ağırlıklıdır. Üç dosya yüzdesinin ortalaması %75 verip kapsamı olduğundan yüksek gösterirdi.

## Sonuç CI'dan neden farklı olabilir?

Yalnızca `DA:` kayıtlarında listelenen satırlar sayılır. Bunları içermeyen dosyalar çıkarılır. Aynı yol ve satırın tekrarlanan kayıtları bir kez sayılır; herhangi bir testte çalışması kapsam demektir. Farklı yol yazımları ayrı kalır. Tek kaynak revizyonu kullanın. Sürüm veya sağlama toplamı uyuşmazlığı hesabı durdurur.

Bu görünüm işlev ve dal kapsamını içermez. Bir satırın çalışması her koşulun test edildiğini veya testlerin geçtiğini kanıtlamaz. Başarısız ve atlanan testleri incelemek için sonuçları [JUnit XML görüntüleyicide](/tr/tools/junit-xml-viewer/) açın.
