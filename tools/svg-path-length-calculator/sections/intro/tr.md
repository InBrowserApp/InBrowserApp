## SVG yolu nasıl ölçülür?

Tek bir `<path>` öğesinin `d` özniteliği içindeki metni kopyalayın ve çevresindeki tırnaklar olmadan yapıştırın. Tarayıcı `getTotalLength()` ile toplam uzunluğu yerel SVG kullanıcı birimleri cinsinden tahmin eder. Önizleme ölçümleri değiştirmeden görünüme sığacak şekilde ölçeklenir. Sınırlayıcı kutu kontur genişliği, işaretçiler ve dönüşümlerden önceki geometrik sınırları verir.

`M0 0 H3 V4 Z` deneyin. İlk iki kenar 3 ve 4 birimdir. Kapatma komutu `Z` 5 birimlik bir köşegen ekleyerek çevreyi 12 yapar. `Z` kaldırıldığında uzunluk 7’ye düşer.

## Eğri üzerinde nokta bulma

İşaretçiyi toplam mesafenin bir yüzdesine yerleştirmek için kaydırıcıyı hareket ettirin. Kapalı üçgenin %50 noktasında işaretçi başlangıçtan 6 birim uzakta `(3, 3)` konumundadır. Bézier eğrisinde mesafenin yarısı 0,5 parametresindeki noktadan farklı olabilir. Tarayıcı `getPointAtLength()` kullanır. Yeni bir taşıma komutu ayrı bir alt yol başlatır. Boşluk uzunluk eklemediği için işaretçi atlayabilir.

## Uzunluğu kontur animasyonunda kullanma

Tek bir sürekli yol için `stroke-dasharray` ve `stroke-dashoffset` değerlerini kopyalanan uzunluğa ayarlayın ve [CSS anahtar kareleriyle](/tr/tools/css-animation-generator/) ofseti sıfıra canlandırın. Birimsiz değerler kullanın. Öğe `pathLength` ayarlıyorsa çizgi değerleri için belirtilen ölçeği kullanın. Her alt yol kesikli çizgi desenini yeniden başlatır.

Aynı yol viewBox, CSS boyutu ve dönüşümlere bağlı olarak daha büyük veya küçük görünebilir. Bir kullanıcı biriminin ekran pikseline eşit olması gerekmez. Tüm çalışmayı [SVG görüntüleyicisinde](/tr/tools/svg-viewer/) kontrol edin. Eğri ve yay tahminleri tarayıcılar arasında biraz farklı olabilir.
