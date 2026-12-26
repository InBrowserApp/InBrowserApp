## PNG dosyasına beyaz dış çizgi nasıl eklenir?

Şeffaf arka planlı, hareketsiz bir PNG veya WebP bırakın. Kesilmiş nesnenin çevresinde beyaz bir çizgi belirir. Genişliği 1 ile 64 piksel arasında ayarlayın ve bir renk seçin veya altı basamaklı onaltılık kod girin. Sonucu PNG olarak indirin. Dama deseni şeffaflığı gösterir ve kaydedilmez.

Koyu bir sayfadaki logo için beyaz çizgiyi veya açık renkli bir ürünü açık arka plandan ayırmak için koyu çizgiyi deneyin. Önizleme ekranınıza uyarlanır. İndirilen resimde orijinal pikseller kendi boyutlarında kalır.

## Tuval neden büyür?

Araç, kenara değen şekillerin etrafında da çizgiye yer kalması için her tarafa çizgi genişliği kadar alan ekler. 12 px çizgili 600 × 400 resim **624 × 424 px** olur. Mevcut şeffaf boşluklar korunur. Fazla alanı kaldırmak için önce [şeffaf kenarları kırpma](../transparent-image-trimmer/) aracını kullanın.

## Deliklere ve yumuşak kenarlara ne olur?

En az %50 opak pikseller şekli belirler. Düz renkli bir katman şekilden her yöne uzanır; köşeleri yuvarlak, dış kenarı yumuşatılmıştır. Orijinal resim üstte durduğu için çizgi rengi yarı saydam alanlardan görünebilir. Genişlik arttıkça dar boşluklar ve delikler kapanabilir. Harfleri ve küçük ayrıntıları ayrı tutmak için daha ince çizgi kullanın.

Beyaz arka plan şeffaf değildir. Şeffaf olmayan bir fotoğraf için önce [resim arka planını kaldırma](../image-background-remover/) aracını kullanın. Resmin tamamına dikdörtgen çerçeve eklemek için [resme kenarlık ekleme](../add-border-to-image/) aracını kullanın.

Araç, tarayıcınızda en fazla 6 megapiksel ve kenar başına 6000 piksel olan hareketsiz resimlerle çalışır. Çıktı, dijital kullanım veya baskı için raster PNG dosyasıdır; vektör kesim yolu içermez.
