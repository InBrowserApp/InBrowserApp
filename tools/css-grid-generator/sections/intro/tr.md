## Bir CSS Grid düzeni oluşturun

Sayfa düzeniyle, kart ızgarasıyla veya boş bir ızgarayla başlayın. Sütun ve satır sayısını belirleyip bunların arasındaki boşlukları ayarlayın. **Satır ve sütun boyutları** bölümünde her sütunun genişliğini ve her satırın yüksekliğini ayrı ayrı belirleyebilirsiniz. Örneğin, `12rem` genişliğinde bir kenar çubuğunun yanındaki `1fr` değerli içerik sütunu kalan alanı doldurur.

## Öğeleri adlandırılmış ızgara alanlarıyla yerleştirin

Boş bir hücreyi, ardından dikdörtgenin karşı köşesini seçin. Tek hücre kullanmak için aynı hücreyi iki kez seçin. Yeniden adlandırmak veya kaldırmak için mevcut alanı seçin. Oluşturulan CSS, kapsayıcıda `grid-template-areas`, her öğede ise `grid-area` kullanır. Her adın dikdörtgen bir alanı kaplaması gerekir. Yeni bir alan için boş hücreler seçin.

## CSS ve HTML kodunu projenize kopyalayın

CSS kodunu stil sayfanıza, HTML kodunu sayfanıza veya bileşeninize kopyalayın. Oluşturulan sınıf adları, öğeleri alanlarına bağlar. Yer tutucu metni kendi içeriğinizle değiştirin. Düzenin kapsayıcıya uyum sağlaması için `fr`, `rem` ve `%` gibi birimler veya `minmax(8rem, 1fr)` gibi bir boyut kullanın.

## Satır, sütun ve aralıkların nasıl çalıştığını öğrenin

CSS Grid’de track terimi, bir satırın veya sütunun kapladığı alanı ifade eder. `fr` birimi kalan alanı paylaştırır, `auto` ise satır veya sütun boyutunu içeriğe göre ayarlayabilir. Aralık, komşu satır veya sütunların arasındaki boşluktur. Tüm ızgaranın çevresinde boşluk bırakmak için kapsayıcıya iç boşluk ekleyin.
