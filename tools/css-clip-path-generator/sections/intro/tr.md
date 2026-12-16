## CSS kırpma yolu nasıl oluşturulur?

Bir başlangıç şekli seçin ve numaralı noktalarını sürükleyin. X ve Y koordinatlarını kaydırıcılarla ayarlamak için bir nokta seçin veya noktaya odaklanıp bir yüzde puanı taşımak için ok tuşuna basın. Sıfırlamak için aynı başlangıç şeklini tekrar seçin.

**Nokta ekle**, son noktadan ilkine uzanan kapanış kenarı dahil, sonraki noktaya giden yolun ortasına yeni bir nokta ekler. Çentik veya yeni köşe oluşturmak için noktayı taşıyın. **Noktayı kaldır**, üç nokta kalana kadar seçili noktayı siler. Üst üste gelen noktalara erişmek için nokta seçiciyi kullanın.

## Çokgen koordinatları nasıl çalışır?

Bildirimi görsel, afiş veya başka bir öğenin CSS kuralına kopyalayın. Örneğin bu üçgenin ucu üst kenarın ortasında, tabanı alt kenar boyuncadır:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Her çift, soldan yatay ve üstten dikey mesafeyi verir. Tarayıcı noktaları sırayla birleştirir ve çokgeni kapatır. Kenarlar kesişirse noktaları yeniden dış hat sırasına taşıyın. Yüzdeler öğenin genişliği ve yüksekliğiyle ölçeklenir; bu nedenle kare önizleme geniş bir afişte uzar.

Kırpma, oradaki metin dahil çokgenin dışındaki alanı gizler. Özgün dikdörtgen kutu düzende yer kaplamaya devam eder. Yuvarlatılmış köşeler için [CSS kenar yuvarlama oluşturucuyu](/tr/tools/css-border-radius-generator/) deneyin. Şekli renk geçişiyle doldurmak için [CSS degrade oluşturucuyu](/tr/tools/css-gradient-generator/) kullanın.
