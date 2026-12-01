## GeoJSON dosyası nasıl sadeleştirilir?

WGS 84 boylam ve enlem koordinatlarını kullanan bir GeoJSON dosyası açın. Korunacak köşe noktalarının yüzdesini belirleyip sadeleştirmeyi uygulayın. Haritada Özgün ve Sadeleştirilmiş görünümler arasında geçiş yapın, köşe noktası sayılarını ve dosya boyutlarını karşılaştırın, ardından oluşan GeoJSON dosyasını indirin. Çizgileri ve çokgen sınırlarını sadeleştirmek, dosyanın bir web haritasına daha kolay yüklenmesini sağlayabilir.

## Yüzde ne anlama gelir?

Yüzde, kaldırılabilir köşe noktaları için geçerlidir. Örneğin %35 seçildiğinde araç, kaldırabileceği köşe noktalarının yaklaşık %35’ini korur. Kalması gereken çizgi uçları ve birleşim noktaları, korunan noktaların toplam oranını yükseltebilir. Birbiriyle çakışan ortak sınırlar birlikte sadeleştirilir. Araç her çokgen detayını korumayı amaçlar, ancak küçük deliklerin ve çok parçalı detayların bazı bölümlerinde ayrıntı kaybı olabilir.

## Sadeleştirilmiş GeoJSON neleri korur?

Araç, coğrafi detayların kimliklerini, özniteliklerini ve nokta koordinatlarını korur. Sadeleştirilen çizgi ve çokgenlerde boylam ile enlem kullanılır. Bu geometrilerin yükseklik verilerine ihtiyacınız varsa özgün dosyayı kullanın. Düşük bir yüzde seçmeden önce sonucu kullanacağınız harita ölçeğinde karşılaştırın. Özgün dosya, harita önizlemesi ve dönüştürme işlemi tarayıcınızda kalır.
