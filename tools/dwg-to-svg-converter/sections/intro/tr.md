## DWG çizimini SVG’ye dönüştürme

**DWG dosyası aç** düğmesine tıklayın veya bir `.dwg` çizimini araca bırakın. Dış hat, delik, eksen çizgileri ve etiketler içeren bir montaj braketi çizimi açmak için **Örnek dene** düğmesine tıklayın. Çizimi önizleyin, ardından bir web sayfasında, belgede veya vektör düzenleyicide kullanabileceğiniz dosyayı kaydetmek için **SVG indir** düğmesine tıklayın. Kaynak çizim cihazınızda işlenir.

## Korunacak katmanları seçme

Çizimin yalnızca ihtiyaç duyduğunuz bölümlerini eklemek için **Katmanlar** bölümünü kullanın. Örneğin bir illüstrasyon için dış hatları ve delikleri seçebilir, açıklamalı bir çizim için eksen çizgilerini ve etiketleri de ekleyebilirsiniz. Seçilen her katman SVG’de kendi adıyla ayrı bir vektör grubu olarak yer alır.

## Çizim ölçeğini koruma

DWG dosyası milimetre veya inç gibi bir uzunluk birimi belirtiyorsa fiziksel boyutlar SVG’ye milimetre cinsinden yazılır. Birim belirtilmemiş çizimlerde SVG’nin viewBox değeri çizim koordinatlarını kullanır. Önizleme çizimi ekrana sığdırır, SVG dosyasında ise seçilen geometrinin çevresinde küçük bir boşluk kalır.

## DWG çiziminin hangi bölümleri dışa aktarılabilir?

Dönüştürücü, model alanındaki çizgiler, çoklu çizgiler, yaylar, daireler, bloklar ve metinler gibi yaygın 2B öğeleri okur. Desteklenen metinler mevcut yazı tipleri kullanılarak vektör dış hatlarına dönüştürülür, bu yüzden özgün çizimdekinden farklı görünebilir. Geometri kâğıt alanındaki bir paftadaysa önce CAD programınızda model alanına aktarın veya taşıyın. Dönüştürmeden önce dış referans olarak eklenmiş çizimleri DWG dosyasına dahil edin. DWG dosyası 3B katılardan oluşuyorsa önce bir 2B çizim olarak dışa aktarın.
