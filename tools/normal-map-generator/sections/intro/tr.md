## Yükseklik haritası normal haritasına nasıl dönüştürülür?

Hareketsiz bir PNG, JPEG veya WebP görüntüsü seçin ya da kabartmalı karo örneğini yükleyin. Yüksek bölgelerin açık renkli olduğu gri tonlamalı bir yükseklik haritası en iyi sonucu verir. Render sırasında bir oluk kabarık görünürse yüksekliği ters çevirin. Şiddeti ayarlayın ve PNG’yi indirmeden önce sonucu gerçek boyutta inceleyin.

Normal haritası, geometri eklemeden yüzeyin ışıkla etkileşimini değiştirir. Tuğla duvarın derzleri çukur görünebilir ancak duvarın dış hatları değişmez. Renkli fotoğraflarda parlaklık yükseklik olarak yorumlanır. Boya, gölge ve yansımalar istenmeyen kabartılar oluşturabilir.

## OpenGL mi DirectX mi?

Yeşil kanalın pozitif yönü Godot’taki gibi yukarıysa **OpenGL (+Y)**, aşağıysa **DirectX (−Y)** seçin. Işık dikey yönde ters görünüyorsa biçimi değiştirin veya içe aktarırken yeşil kanalı ters çevirin. İki işlem birbirini etkisiz kılar. Motorun kanalları yön olarak okuması için PNG’yi normal haritası veya renk dışı veri olarak içe aktarın.

## Renkler ve kenarlar

Sobel filtresi 3 × 3 piksellik bir alanda eğimi ölçer. Şiddet ayarı, vektör normalize edilmeden önce eğimleri ölçekler. Kırmızı, yeşil ve mavi kanallar teğet uzayındaki X, Y ve Z bileşenlerini kodlar. Düz alanlar mavi-mor renktedir ve RGB değerleri `128, 128, 255` olur. Tarayıcı kanal başına 8 bit okur ve saydam bölgeleri siyah zemin üzerindeymiş gibi işler. Çıktı, özgün boyutlarda opak bir PNG’dir.

Doku zaten kesintisiz tekrarlanabiliyorsa karşı kenardan örnek almak için kenarları birleştirin. Aksi halde filtre en yakın kenar pikselini tekrarlar. Önce [parlaklık ve kontrastı](../image-brightness-contrast/) ayarlayabilir veya GPU dokularını [DDS ve KTX2 Görüntüleyici](../dds-ktx2-viewer/) ile inceleyebilirsiniz.
