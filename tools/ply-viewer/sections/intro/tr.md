## PLY nokta bulutu veya ağı açma

3B olarak incelemek için bir `.ply` dosyası açın veya görüntüleyiciye sürükleyip bırakın. Görüntüleyici metin tabanlı ASCII PLY dosyalarını ve hem little-endian hem big-endian bayt sırasındaki ikili PLY dosyalarını okur. Tarama verilerinden elde edilen nokta bulutlarını ve 3B yazılımlardan dışa aktarılan çokgen ağları açabilirsiniz. Dosya cihazınızda kalır. Renkli bir nokta bulutunu incelemek için yerleşik arazi örneğiyle başlayın.

## Noktaları, yüzeyleri ve renkleri inceleme

Döndürmek için sürükleyin. Yakınlaştırmak veya uzaklaştırmak için fare tekerleğini kullanın ya da iki parmağınızı açıp kapatın. Seyrek noktaları daha rahat görmek veya birbirine yakın noktaları ayırt etmek için **Nokta boyutu** ayarını değiştirin. Nokta boyutu ekrandaki önizlemeyi etkiler. Ağlarda tel kafes görünümüne geçebilir veya yüzeydeki iki nokta arasındaki mesafeyi ölçebilirsiniz.

PLY dosyaları her nokta veya ağ köşesi için ayrı bir RGB rengi saklayabilir. Dosyada varsa görüntüleyici bu renkleri kullanır. PLY geometrisi koordinatları saklar ve köşe noktalarını birleştiren çokgen yüzleri tanımlayabilir. Görüntüleyici bu çokgenleri ekranda göstermek için üçgenlere böler.

## Eleman sayılarını ve boyutları okuma

**Noktalar**, nokta bulutundaki konumların sayısını gösterir. Ağlarda **Köşe noktaları** dosyadaki köşe noktalarının sayısını, **Üçgenler** ise görüntülenen ağdaki üçgen sayısını gösterir. Genel boyutlar dosyadaki koordinatlara göre hesaplanır. PLY standart bir uzunluk birimi tanımlamaz. Boyutları yorumlamak için tarama cihazında veya dışa aktarma ayarlarında kullanılan ölçü birimine bakın.

STL olarak kaydedilmiş bir ağı [STL Görüntüleyici](../stl-viewer/) ile açın.
