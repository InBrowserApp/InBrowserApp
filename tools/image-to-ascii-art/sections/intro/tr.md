## Görseli ASCII sanatına dönüştürün

Sabit bir PNG, JPEG veya WebP dosyası seçin ya da örneği deneyin. Genişliği metni yapıştıracağınız yere göre ayarlayın. Terminal için 80 karakterle başlayın veya daha ayrıntılı bir resim için 120 deneyin. Sonucu kopyalayın veya düz metin dosyası indirin.

Sade bir arka plan üzerindeki belirgin siluet genellikle karmaşık bir sahneden daha iyi sonuç verir. Dikkat dağıtan bölümleri kaldırmak veya bir yüze odaklanmak için [görsel kırpıcıyı](/tr/tools/image-cropper/) kullanın.

## Resim nasıl metne dönüşür?

Her karakter küçük bir bölgenin parlaklığını temsil eder. Açık arka planda koyu alanlar `@` ve `#` gibi yoğun karakterler kullanır. Açık alanlarda nokta veya boşluk kullanılır. Koyu arka planda açık metin için eşleştirmeyi ters çevirin. Saydam alanlar seçilen arka planla karışır.

Eş aralıklı karakterlerin çoğu genişliğinden daha uzundur. Dönüştürücü her hücreyi genişliğinin iki katı yüksekliğinde kabul eder. Bu nedenle 80 karakter genişliğindeki kare bir görsel 40 satır üretir. Çıktı 320 satırla sınırlıdır.

## Resmin hizasını koruyun

Eş aralıklı yazı tipi kullanın; boşlukları ve satır sonlarını koruyun. Markdown README için sanatı sınırlandırılmış bir kod bloğuna yapıştırın. Satırlar kayıyorsa genişliği azaltın. TXT dosyası yalnızca karakter içerir, bu yüzden düzenleyicinizin renklerini ve yazı tipini kullanır.

Bir ifadeden büyük harfler oluşturmak için [ASCII sanatı oluşturucuyu](/tr/tools/ascii-art-generator/) deneyin. Bir resimdeki yazılı sözcükleri çıkarmak için [Görselden Metne (OCR)](/tr/tools/image-to-text-converter/) aracını kullanın.
