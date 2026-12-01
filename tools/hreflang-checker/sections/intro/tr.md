## HTML kodunu veya XML site haritasını kontrol edin

Alternatif bağlantıları incelemek için sayfanın HTML kodundaki head bölümünü yapıştırın veya yerel bir HTML dosyası açın. HTML’de mutlak kanonik URL yoksa yayındaki sayfanın URL’sini girin. Site haritasındaki `xhtml:link` etiketlerini kontrol etmek için **XML site haritası** biçimini seçin. Araç, sağladığınız kaynağı tarayıcınızda inceler.

## Dil kodlarını ve alternatif URL’leri okuyun

`en` gibi desteklenen bir dil kodu kullanın. Dilerseniz `zh-Hans` veya `en-GB` örneklerindeki gibi yazı sistemi ya da bölge kodu ekleyin. İsteğe bağlı varsayılan sayfa için `x-default` kullanın. Her alternatif bağlantı mutlak bir URL gerektirir. Bir dil kodunun aynı sayfada tekrarlanması hangi sürümün hedeflendiğini belirsiz hâle getirebilir.

## Sayfanın kendisine ve kaynak sayfaya verdiği bağlantıları doğrulayın

hreflang kullanan bir sayfanın kendisine de bağlantı vermesi gerekir. Site haritası alternatif sayfayı da içeriyorsa araç, bu sayfanın kaynak sayfaya dönüş bağlantısı verip vermediğini kontrol edebilir. **Dönüş bağlantısı kontrol edilmedi** sonucu, bağlantıyı doğrulamak için sağlanan kaynağın yetersiz olduğunu belirtir. İki sayfayı tek seferde karşılaştırmak için her ikisini de içeren bir site haritası sağlayın.

## Yayınlamadan önce sonuçları inceleyin

Sorun bulunan sayfalarla başlayın. HTML kodunu veya site haritasını düzeltin, ardından güncel işaretlemeyi tekrar kontrol edin. Her alternatif bağlantının yayındaki doğru dil sürümüne işaret ettiğini doğrulayın. [Google Arama Merkezi’nin yerelleştirilmiş sürümler kılavuzu](https://developers.google.com/search/docs/specialty/international/localized-versions)
