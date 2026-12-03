## GS1 barkodu hangi bilgileri içerir?

Bir GS1 barkodu tek taramada birden çok değer aktarabilir. Her GS1 uygulama tanımlayıcısı (AI), hemen ardından hangi bilginin geldiğini belirtir. Örneğin `(01)09521234543213(17)271231(10)LOT-204B(21)00042` dizisinde (01) GTIN’i, (17) YYMMDD biçimindeki son kullanma tarihini, (10) parti veya lot numarasını, (21) ise seri numarasını gösterir. Sonuçlarda baştaki sıfırlar korunur ve her alan ayrı bir satırda gösterilir.

## Okuyucu çıktısını veya GS1 Digital Link bağlantısını yapıştırın

GS1-128, GS1 DataMatrix veya GS1 QR barkodundan okunan metni ya da barkodun altında yazan parantezli metni yapıştırın. `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` gibi GS1 Digital Link URL’lerini de doğrudan web tarayıcınızda çözümleyebilirsiniz. Çözümlenen değerleri okunabilir biçimde saklamak için **Alanları kopyala** düğmesini kullanın.

## Alan sınırlarını ve tarihleri kontrol edin

Ham tarama verisinde parti numarası gibi değişken uzunluktaki bir değeri başka bir alan izliyorsa araya grup ayracı girer. Okuyucu ayracı çıktıdan çıkarıyorsa parantezli metni kullanın veya okuyucuyu bu karakteri gönderecek şekilde ayarlayın. Ham veride grup ayracını görünür biçimde belirtmek için `{GS}` de kullanılabilir. AI (15) için tavsiye edilen tüketim tarihi ve AI (17) için son kullanma tarihi tanımlarına [GS1 uygulama tanımlayıcıları listesinden](https://ref.gs1.org/ai/) bakabilirsiniz.
