## Plus Code GPS koordinatlarına dönüştürme

Açık Konum Kodu olarak da bilinen Plus Code dikdörtgen bir alanı tanımlar. Sokak adresi olmadan bir teslimat girişini veya buluşma yerini açıklayabilir. Merkezi ve iki köşeyi almak için artı işareti dahil tam kodu yapıştırın. Koordinatlar tarayıcınızda kalır.

Örneğin `8FVC2222+22` kodunun merkezi `47.0000625, 8.0000625` konumudur. İlk sayı enlem, ikinci sayı boylamdır. Hücre içindeki her nokta aynı kodu paylaşır, bu nedenle çözme işlemi özgün GPS ölçümünü geri getiremez.

## Kısa Plus Code nasıl kullanılır?

Yerel bir adres yalnızca `2222+22` ve ardından bir yer adı gösterebilir. Bu örnekte yalnızca kodu girip `47, 8` gibi yakındaki bir nokta sağlayın. Dönüştürücü en yakın eşleşen hücreyi bulup eksik ön eki tamamlar. Yer adlarını aramaz.

Aynı kısa kod birçok konumu gösterebilir. Uzak bir referans yanlış sonuç üretebilir. Tamamlanan koordinatları doğrulayın ve alıcı başka yerdeyse tam kodu paylaşın.

## Hassasiyet seçme

Kod oluşturmak için enlem ve boylamı ondalık derece olarak girin. Derece, dakika ve saniye için önce [koordinat dönüştürücüyü](/tr/tools/dms-coordinate-converter/) kullanın. Ondalık virgülle `47,0000625; 8,0000625` girin.

Varsayılan 10 karakter artı işaretini içermez. Bu, ekvatorda yaklaşık 14 metre yüksekliğinde ve en fazla 14 metre genişliğinde bir hücre verir. On birinci karakter hücreyi beş satır ve dört sütuna böler. Daha fazla basamak GPS sensörünün doğruluğunu artıramaz. [Açık Konum Kodu belirtimi](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) en fazla 15 anlamlı karakter tanımlar. Başka bir ızgara biçimi için [Geohash dönüştürücüyü](/tr/tools/geohash-encoder-decoder/) kullanın.
