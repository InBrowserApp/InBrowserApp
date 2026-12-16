## Görsele CSS filtreleri nasıl uygulanır?

Örnek üzerindeki kaydırıcıları ayarlayın veya cihazınızdan sabit bir PNG, JPEG ya da WebP seçin. Görsel tarayıcınızda kalır. Efekti karşılaştırmak için orijinale geçin, ardından bildirimi görselinizin CSS kuralına kopyalayın. Özgün dosya değişmez.

Daha canlı bir ürün küçük resmi için `filter: contrast(110%) saturate(125%);` deneyin. İmleç üzerine gelene kadar tek renkli bir görsel göstermek için görsele `filter: grayscale(100%);` ve üzerine gelindiğinde `filter: none;` uygulayın. Dokunmatik ekranlarda önemli bilgileri üzerine gelmeden görünür tutun.

## Filtre sırası neden önemlidir?

Tarayıcı işlevleri soldan sağa uygular. Örneğin `grayscale(100%) sepia(100%)` sıcak kahverengi bir ton verir. Sırayı ters çevirmek gri tonlamalı bir görselle sonuçlanır. Oluşturucu kontrollerde gösterilen sırayı kullanır ve nötr ayarları çıkarır. Sıfırlama `filter: none;` değerine döner.

Parlaklık, kontrast ve doygunluk %100 değerinde değişmez. Daha yüksek değerler etkiyi artırır. Renk tonu döndürme renkleri bir açı kadar kaydırırken bulanıklık CSS piksellerini kullanır. Bulanık kenarlar görselin dışına taşabilir. Önizleme bunları çerçevede kırpar.

## CSS filtresi neleri etkiler?

Bir kapsayıcıdaki filtre metnini ve alt öğelerini de etkiler. Açıklamaları keskin tutmak için doğrudan görseli hedefleyin. Yarı saydam bir panelin arkasındaki alanı bulanıklaştırmak için panele `backdrop-filter` uygulayın. CSS efektleri geri alınabilir, bu yüzden özel bilgileri gizlemek için asla bulanıklık kullanmayın.

Ayarlanmış pikselleri PNG olarak kaydetmek için [görsel parlaklık ve kontrast ayarlayıcıyı](/tr/tools/image-brightness-contrast/) kullanın. Görünür dış hattı değiştirmek için [CSS clip-path oluşturucuyu](/tr/tools/css-clip-path-generator/) deneyin.
