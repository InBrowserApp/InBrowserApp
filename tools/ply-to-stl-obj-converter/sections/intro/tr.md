## PLY dosyasını STL veya OBJ’ye dönüştürme

**PLY dosyası aç** düğmesine tıklayın veya ASCII ya da ikili biçimdeki bir `.ply` dosyasını araca bırakın. **Çıktı biçimi** bölümünde STL veya OBJ’yi seçin, ardından dönüştürülen dosyayı indirin. Çokgen yüzlerden oluşan küçük bir rampayı dönüştürmek için **Örnek dene** düğmesine tıklayın. Aynı kaynak dosyayı yeniden açmadan çıktı biçimini değiştirebilirsiniz. Dönüştürme işlemi tarayıcınızda yapılır.

## Modeliniz için çıktı biçimini seçme

Yüzey ağını dilimleme yazılımında açmak için STL’yi seçin. Dönüştürücü, çokgen yüzleri üçgenlere ayırır ve ikili bir STL dosyası oluşturur. Dosyanız yüz içermeyen bir nokta bulutuysa noktaları korumak için OBJ’yi seçin ve çıktıyı OBJ nokta verilerini destekleyen bir yazılımda açın. Nokta bulutundan yazdırılabilir bir ağ elde etmek için önce bir yüzey oluşturma aracı kullanın.

## Ölçek, normaller ve renkler nasıl aktarılır?

Her iki biçimde de kaynak eksenler ve koordinat ölçeği korunur. PLY koordinatları milimetre cinsindeyse çıktıyı başka bir uygulamaya aktarırken milimetreyi seçin. STL koordinatları tek duyarlıkla yazar ve yüzleri normal vektörleriyle birlikte saklar. OBJ, yüzey geometrisini ve PLY dosyasında varsa köşe noktası normallerini içerir. Çıktı geometriden oluşur. Özgün dosyanın renklerini incelemek için [PLY Görüntüleyici](../ply-viewer/) aracını kullanın.
