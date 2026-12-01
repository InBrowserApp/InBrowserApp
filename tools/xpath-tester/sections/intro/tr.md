## XPath ifadelerini XML üzerinde test etme

XML’i yapıştırın veya UTF-8 kodlu bir dosya açın. Bir XPath ifadesi girip **XPath’i değerlendir** düğmesine basın. Bir seçiciyi entegrasyonda, testte veya betikte kullanmadan önce tarayıcının XPath 1.0 motoruyla deneyin. Girdiler ve sonuçlar tarayıcınızda kalır.

## Sonucu okuma ve kullanma

XPath düğüm seçebilir veya metin, sayı ya da mantıksal değer döndürebilir. Eşleşen öğeler XML olarak görünür. Öznitelikler ve metin düğümleri kendi değerlerini gösterir. Örneği yükleyip kitap kimliklerini almak için `//ns:book/@id`, kitapları saymak için `count(//ns:book)` yazın. Başka bir yerde kullanmak için sonucu kopyalayın.

## Ad alanı içeren XML’i sorgulama

XML kök öğesinde tanımlanan önekleri kullanın veya **Ad alanı eşlemeleri** bölümünde kendi öneklerinizi ekleyin. Örneğin `b=urn:books` eşlemesiyle `//b:book` sorgusunu çalıştırabilirsiniz. Kök öğede varsayılan bir ad alanı tanımlanmışsa araç, `ns` gibi kullanılmayan bir önek atar ve sonuçla birlikte gösterir. Kaynak XML’de önek bulunmasa bile XPath ifadesindeki öğe adlarında bu öneki kullanın.
