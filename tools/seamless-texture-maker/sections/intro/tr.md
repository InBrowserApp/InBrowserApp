## Fotoğraftan dikişsiz doku nasıl yapılır?

Eşit aydınlatılmış bir taş, kum, çimen veya kâğıt yakın çekimi seçin. Harmanlamadan önceki ve sonraki 3 × 3 tekrarı karşılaştırmak için **Orijinal** ve **Döşenmiş** arasında geçiş yapın. Dört köşenin birleştiği yerleri inceleyin. İndireceğiniz görseli kontrol etmek için **Tek döşeme** görünümünü kullanın.

%20 örtüşmeyle başlayın. Düz bir çizgi hâlâ göze çarpıyorsa oranı artırın. Ayrıntılar çift görünüyorsa azaltın. Araç karşılıklı kenarları yatay ve dikey olarak saydamlıkla birlikte harmanlar. Tuğla sıralarını hizalayamaz, güçlü bir gölgeyi kaldıramaz veya her döşemede tekrarlanan belirgin bir nesneyi gizleyemez. Bu öğeleri çıkarmak için önce [görseli kırpın](../image-cropper/).

## PNG neden görselimden daha küçük?

Örtüşme fotoğrafın bir bölümünü iki kez kullanır. **1000 × 600 px** boyutundaki bir fotoğrafta %20 örtüşme ile sol ve sağ kenarlar 200 px, üst ve alt kenarlar ise 120 px genişliğinde bir şeridi paylaşır. Oluşan döşeme **800 × 480 px** boyutundadır. Her örtüşme tam piksele yuvarlanır ve en az üç piksel olur.

## Tekrarlanan dokunuzu kullanma

Her önizleme modunda indirilen dosya tek bir PNG döşemesi içerir. Web arka planı için CSS içinde `background-repeat: repeat` kullanın. 3B malzemede her iki eksende tekrarlı sarma kullanın. Gri tonlamalı bir yükseklik dokusunda [normal haritası oluşturucu](../normal-map-generator/), yüzey ayrıntılarını hesaplarken kenarları sarmalayabilir.
