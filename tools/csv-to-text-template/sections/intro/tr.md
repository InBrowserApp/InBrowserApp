## CSV satırlarından metin nasıl oluşturulur?

Bir elektronik tablo aralığı yapıştırın veya UTF-8 CSV ya da TSV dosyası açın. İlk satıra sütun adlarını ekleyin. Mesajınızı yazın ve yer tutucusunu imlece eklemek için bir sütun seçin. Her satır aynı şablonu özgün sırada bir kez doldurur.

Örneğin bu tabloyla başlayın.

```csv
Name,Order
Mina,0042
Alex,0075
```

`Merhaba {{Name}}, {{Order}} numaralı siparişiniz hazır.` ile ilk mesaj **Merhaba Mina, 0042 numaralı siparişiniz hazır.** olur. Sonraki mesajda Alex ve 0075 kullanılır. Bildirimler arasında boş satır veya ürün listesi için tek satır sonu seçin. Sonuçları kopyalayın veya bir TXT dosyası indirin.

## Yer tutucular nasıl çalışır?

Sütun adlarında büyük ve küçük harfler önemlidir. Adın çevresindeki boşluklar kaldırılır. `{{First name}}` örneğindeki gibi iç boşluklara izin verilir. Başlıklar benzersiz olmalı; süslü ayraç ve satır sonu içermemelidir. Boş hücreler hiçbir şey eklemez. Değerler metin olarak kalır; baştaki sıfırlar korunur ve başka bir yer tutucu içeren değer tekrar genişletilmez.

Virgül veya satır sonu içeren CSV hücrelerini tırnak içine alın. Kayıtlar arasındaki boş satırlar atlanır. Sütunlar yanlış görünüyorsa ayırıcıyı kontrol edin veya verileri [CSV düzenleyicide](/tr/tools/csv-editor/) düzeltin.

## Düz metin adres mektup birleştirme

Bunu hatırlatmalar, katalog açıklamaları veya başvuru listeleri için kullanın. İşlem tarayıcıda kalır. Araç mesaj göndermez veya şablon kodu çalıştırmaz. Paylaşmadan önce çıktıyı inceleyin. Her satır için ayrı biçimlendirilmiş belge oluşturmak üzere [Word şablon doldurucuyu](/tr/tools/word-template-filler/) kullanın.
