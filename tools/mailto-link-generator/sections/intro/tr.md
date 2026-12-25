## E-posta bağlantısı nasıl oluşturulur?

Alıcı adresini girin, örneğin `hello@example.com`. Gönderen için bir taslak hazırlamak istiyorsanız konu veya düz metin biçiminde bir ileti ekleyin. Birden fazla adresi virgülle ayırın. Farklı alıcılara gönderilebilecek bir şablon hazırlamak için Kime alanını boş bırakabilirsiniz.

- **Mailto bağlantısını** site düzenleyicinizdeki URL alanına, bir düğmeye veya e-posta imzanıza ekleyin. Örneğin `mailto:hello@example.com?subject=Order%20status` alıcı adresini doldurur ve konuya “Order status” (Sipariş durumu) yazar.
- **HTML kodunu** sayfanın kaynak koduna yapıştırın. Bağlantıda görünecek metni seçin, örneğin “Sipariş hakkında bilgi alın”. Bu metin e-postada görünmez.

## Boşluklar, özel karakterler ve satır sonları

Mailto bağlantısında boşluk `%20`, artı işareti `%2B`, satır sonu ise `%0D%0A` olarak kodlanır. Metni önceden kodlamadan olduğu gibi girin. Örneğin `A & B` ifadesi `A%20%26%20B` olur. Tarayıcının URL’yi doğru okuması için HTML kodunda alanlar `&amp;` ile ayrılır. Tek bir değeri incelemek için [URL bileşeni kodlama ve kod çözme aracını](/tr/tools/url-component-encoder-decoder/) kullanın.

## Bağlantı açıldığında ne olur?

Cihazda ayarlanmış bir e-posta uygulaması düzenlenebilir bir taslak açabilir. Gönderen taslağı gözden geçirir ve gönderip göndermeyeceğine karar verir. Bazı uygulamalar Bilgi (Cc) veya Gizli (Bcc) alanlarını yok sayabilir, uzun taslakları kısaltabilir ya da varsayılan bir e-posta uygulaması seçmenizi isteyebilir. İletiyi kısa tutun ve bağlantıyı kullanılacağı cihazlarda deneyin. Standart bir mailto bağlantısıyla dosya eklenemez.

Gizli (Bcc) dahil tüm alanlar bağlantının içinde görünür. Herkese açık bağlantılara özel adresler veya gizli bilgiler eklemeyin. Bu araç, görünen ad içermeyen ve ASCII karakterleriyle yazılan yaygın e-posta adreslerini kabul eder. [E-posta doğrulayıcı](/tr/tools/email-validator/) adresin yapısını denetleyebilir ancak posta kutusunun varlığını doğrulayamaz.
