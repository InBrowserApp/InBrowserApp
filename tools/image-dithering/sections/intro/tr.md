## Fotoğrafı siyah beyaz noktalara dönüştürün

Hareketsiz bir PNG, JPEG veya WebP seçin ya da örneği deneyin. Yüzlerdeki ve gökyüzündeki gölgeleri korumak için **%100** ile başlayın. Logoda daha temiz konturlar için gücü azaltın. **%0** değerinde tek bir parlaklık eşiği her pikseli siyah veya beyaza dönüştürür.

Sonucu orijinalle karşılaştırın ve nokta desenini incelemek için gerçek boyuta geçin. Tarayıcı komşu noktaları ölçeklerken birleştirdiğinden sığdırılmış önizleme gri görünebilir. Orijinal piksel boyutlarını korumak için PNG indirin.

## Floyd–Steinberg yöntemi nasıl çalışır?

Her piksel beyaz üzerine birleştirilir ve bir parlaklık değerine dönüştürülür. Yerine en yakın siyah veya beyaz değer geçer. Tam güçte fark, henüz işlenmemiş dört komşu piksele aktarılır. Sağdaki piksel 7/16; alttaki üç piksel soldan sağa 3/16, 5/16 ve 1/16 alır.

Örneğin orta gri bir alan siyah ve beyaz noktaların karışımına dönüşür. Uzaktan bakıldığında çıktı yalnızca iki renk içerse de desen bir ara ton izlenimi verir.

## E-kâğıt veya termal baskı için görsel hazırlama

Önce [görüntüyü yeniden boyutlandırın](/tools/image-resizer/) ve cihazın çözünürlüğüne ayarlayın. 800 × 480 ekran için dithering uygulamadan önce 800 × 480 boyutunda bir görüntü hazırlayın. Sonradan boyutlandırma deseni bulanıklaştırıp gri tonları geri getirebilir.

PNG, opak siyah ve beyaz pikseller kullanır. Dosya kodlaması piksel başına bir bitten fazla kullanabilir. Yazılımınız 1 bit BMP gerektiriyorsa indirdiğiniz PNG dosyasını [BMP dönüştürücüde](/tools/image-to-bmp-converter/) açın ve 1 bit seçeneğini seçin.
