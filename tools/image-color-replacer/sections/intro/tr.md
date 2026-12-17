## Görselde bir renk nasıl değiştirilir?

PNG, JPEG veya WebP biçiminde hareketsiz bir görsel açın. Orijinal rengi almak için önizlemede bir piksel seçin veya altı basamaklı bir onaltılık renk kodu girin. Yeni bir renk seçin ya da eşleşen pikselleri şeffaf yapın. PNG dosyasını indirmeden önce sonucu orijinal görselle karşılaştırın. Görseliniz tarayıcıda kalır.

Örneğin turuncu bir logoyu maviye çevirmek için değiştirilecek renk olarak `#FF8800`, yeni renk olarak `#2563EB` girin. Tolerans sıfırken yalnızca RGB değerleri seçilen renkle tam olarak eşleşen pikseller değişir. Birbirinden uzakta olsalar bile bu renkteki tüm alanlar değişir.

## Tolerans nasıl çalışır?

JPEG görselinin kenarlarında birbirinden biraz farklı tonlar varsa toleransı kademeli olarak artırın. Kaydırıcı, RGB renk uzayında iki renk arasında izin verilen en büyük uzaklığı belirler. Bu değer, siyah ile beyaz arasındaki uzaklığın yüzdesi olarak ifade edilir. Tolerans %100 olduğunda görünür piksellerin tümü eşleşir. Eşleşen her piksel aynı yeni rengi aldığından yüksek tolerans gölge ve doku ayrıntılarını silebilir.

## Düz bir rengi şeffaf yapma

Beyaz bir arka planı kaldırmak için beyazı seçin ve şeffaflık seçeneğini etkinleştirin. Ana nesnenin üzerindeki beyaz ayrıntılar da kaybolur. Karmaşık arka planlı bir fotoğraf için [görsel arka planını kaldırma aracını](/tr/tools/image-background-remover/) deneyin.

Damalı desen şeffaflığı gösterir ve PNG dosyasında yer almaz. Bir rengi başka bir renkle değiştirdiğinizde her pikselin mevcut opaklığı korunur. Şeffaflık seçeneğini etkinleştirdiğinizde eşleşen pikseller tamamen şeffaf olur. İndirilen PNG, görselin özgün piksel boyutlarını korur ve kanal başına 8 bit kullanır.
