## SVG’yi CSS arka planı olarak kullanma

Bir `<svg>` öğesi yapıştırın, `background-image` seçin ve bildirimi bir CSS kuralına kopyalayın. Kök öğede SVG ad alanı yoksa dönüştürücü bunu ekler. Önizleme, sayfanız boyutlandırma veya maskeleme uygulamadan önceki kaynak görseli gösterir.

Örnek simgeyi bir düğmede deneyin. Ortalanmış tek bir simge göstermek için `background-repeat: no-repeat;`, `background-position: center;` ve `background-size: 24px 24px;` ayarlarını kullanın. SVG’nin istendiği gibi ölçeklenmesi için `viewBox` değerini koruyun.

## Veri URL’si neden %23 içeriyor?

Veri URL’si görseli stil sayfasına gömer. `data:image/svg+xml,` sonrasındaki bölüm yüzde kodlamalı UTF-8’dir. Gerçek bir `#` işareti URL’de bir parça başlattığından `#2563eb` gibi bir renk `%232563eb` olur. Tırnak işaretleri ve satır sonları da kodlanır. CSS özelliği veya `url()` sarmalayıcısı olmadan yalnızca URL gerektiğinde **Veri URL’si** seçeneğini kullanın.

## Maskeyle simge rengini değiştirme

Arka plan olarak yüklenen SVG ayrı bir görseldir ve çevresindeki metnin rengini devralmaz. Tek renkli bir simge için `mask-image` bildirimini genişliği ve yüksekliği olan bir öğeye kopyalayın. `background-color: currentColor;`, `mask-size: contain;` ve `mask-repeat: no-repeat;` ekleyin. Opak alanlar öğenin rengini gösterir, saydam alanlar ise gizler.

Küçük ve kendi kendine yeterli simgeler en iyi sonucu verir. Görsel modunda harici yazı tipleri ve bağlantılı görseller kullanılamayabilir. Kodlama betikleri kaldırmaz veya güvenilmeyen SVG’yi HTML’ye eklemek için güvenli hâle getirmez. Kaynak boyutunu küçültmek için [SVG iyileştiriciyi](/tr/tools/svg-optimizer/), Base64 dosya URL’si için [dosyadan data URI’ye dönüştürücüyü](/tr/tools/file-to-data-uri-converter/) kullanın.
