## Öğeleri CSS Flexbox ile ortalayın

Ortalanmış örneği seçin ve CSS kodunu kopyalayın. `.container` sınıfını üst öğeye uygulayın veya seçiciyi kendinizinkiyle değiştirin. Doğrudan alt öğeler flex öğeleri olur. Bir giriş formunu dikey ortalamak için üst öğeye ek yükseklik verin; örneğin tam ekran için `min-height: 100dvh` kullanın.

Yatay yazımda `flex-direction: row` ile `justify-content` alanı yatay dağıtır ve `align-items` öğeleri dikey konumlandırır. `column` seçildiğinde eksenler yer değiştirir. Satırın başlangıcı belgenin metin yönünü izler. Satırı ters çevirmek görsel sırayı değiştirir ancak klavye gezinmesi belge sırasını korur.

## Araç çubuğunu aralıklı yerleştirin veya etiketleri kaydırın

İki gruplu bir araç çubuğunda `space-between`, alan varsa grupları karşı uçlara iter. 12px değerindeki `gap`, komşu öğeler arasında en az 12 piksel bırakır. Kapsayıcının çevresine iç boşluk eklemez. Alt öğeler tüm alanı dolduracak şekilde büyürse `justify-content` değişikliğinin görünür etkisi olmayabilir.

Satıra kaydırma örneğini deneyin ve öğe sayısını değiştirin. `flex-wrap: wrap` ile öğeler artık sığmadığında yeni satıra geçer. Satırlar arasında çapraz eksende fazladan alan varsa satırları grup olarak konumlandırmak için `align-content` kullanın. `nowrap` ile etkisi yoktur.

Her flex satırı alanı bağımsız dağıtır. Kartların birden fazla satır boyunca sütunlarda hizalanması gerekiyorsa [CSS Grid oluşturucuyu](/tr/tools/css-grid-generator/) deneyin.
