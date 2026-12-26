## TXT dosyası EPUB'a nasıl dönüştürülür?

UTF-8 kodlamalı bir metin dosyası açın veya taslak yapıştırın. Başlığı kontrol edin, isterseniz yazar ve `en` gibi bir dil kodu ekleyin. Emin değilseniz dili boş bırakın. Dönüştürme tarayıcınızda gerçekleşir. EPUB dosyasını indirip okuma uygulamanızda veya [EPUB Okuyucu](../epub-reader/) ile açın.

EPUB metni yazı tipi boyutuna veya ekran genişliğine göre yeniden akar. Metnin ve paragrafların sırası korunur, ancak sayfa numaraları, yinelenen boşluklar ve girintiler değişebilir. Dosya eski bir kodlama kullanıyorsa önce [Metin Kodlama Dönüştürücü](../text-encoding-converter/) ile UTF-8'e dönüştürün.

## Bölüm başlıklarından içindekiler nasıl oluşturulur?

`Bölüm 1 — İskele` gibi kısa, numaralı bir başlığı ayrı bir satıra yazın. Örnek, içindekilerde iki giriş oluşturur. İlk başlıktan önceki metin, kitap adı altında ayrı bir giriş alır. İndirmeden önce listeyi kontrol edin. Bir satır yanlışlıkla başlık olarak algılandıysa onu düzenleyin veya tek bölüm bırakmak için bölüm algılamayı kapatın.

## Kısa satırları birleştirmeli miyim?

Şiir ve diyaloglarda satır sonlarını koruyun. Dar bir sütundan kopyalanmış düz yazıda, her paragrafın doğal biçimde kayması için satır birleştirmeyi açın. Boş satır yine yeni bir paragraf başlatır.

`<note>` metni görünür kalır ve yıldız işaretleri aynen korunur. İşaretlemeyi başlıklara, bağlantılara veya vurgulara dönüştürmek için [Markdown ve HTML'den EPUB'a dönüştürücüyü](../markdown-html-to-epub-converter/) kullanın.
