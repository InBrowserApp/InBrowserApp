## Orijinal e-posta üstbilgilerini kopyalayın

İleti kaynağını açıp üstbilgilerin tümünü kopyalayın veya kaydedilmiş bir EML dosyasını açın. Gmail’de iletinin Diğer menüsünden **Orijinali göster** seçeneğini kullanın. Outlook’ta internet üstbilgileri ileti ayrıntılarında bulunur. Analizör, iletinin üstbilgi bölümünü tarayıcınızda işler. [Gmail](https://support.google.com/mail/answer/29436?hl=en) ve [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook) yönergelerine bakabilirsiniz.

## SMTP teslimat yolunu okuyun

Posta sunucuları, bir iletiyi kabul ederken en üste bir `Received` üstbilgisi ekler. Zaman çizelgesi, kayda geçen en eski aktarım adımından başlamak için bu alanları ters sırada gösterir. Her adımda gönderen ve alan sunucu, varsa protokol ve UTC cinsinden kaydedilen zaman görünür. Ayrıştırılan bilgileri orijinal alanla karşılaştırmak için **Received üstbilgisi** bölümünü açın. Ayrıntılar için [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) ve [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html) belgelerine bakın.

## Aktarım adımları arasındaki gecikmeleri yorumlayın

Gecikme, art arda kaydedilen iki zaman arasındaki farktır. Örnekte gönderen ve alan aktarma sunucuları iletiyi 42 saniye arayla kayda alır. Eksik zaman damgaları çizelgede boşluk bırakır. Bir zaman damgası önceki adımınkinden erkense sunucu saatleri arasındaki farkları kontrol edin. Üstbilgiler, iletinin bu kopyasında kaydedilen yolu gösterir. Gecikmenin nerede oluştuğunu veya iletinin gelen kutusuna ulaşıp ulaşmadığını doğrulamak için e-posta sağlayıcınızın günlüklerine bakın.
