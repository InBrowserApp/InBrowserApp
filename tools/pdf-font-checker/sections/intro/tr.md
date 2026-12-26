## Yazı tiplerinin PDF dosyasına gömülü olup olmadığını kontrol etme

Yazı tipi kaynaklarını görmek için bir PDF seçin. Önce **Gömülü değil** kayıtlarını kontrol edin. Matbaanız gömülü yazı tipleri istiyorsa kaynak belgeyi açın, gömülmesine izin verilen bir yazı tipi seçin ve yazı tipi gömme seçeneği açıkken PDF dosyasını yeniden dışa aktarın. Göndermeden önce yeni dosyayı kontrol edin.

Raporu daraltmak için yazı tipi adına göre arayın. Kopyalama, görünür listenin dışındakiler dahil tüm eşleşmeleri içerir. Sayfa numaraları kapak dahil 1'den başlar. Ayrı yazı tipi kaynakları aynı ada ve farklı gömme durumlarına sahip olabilir.

## Yazı tipi ayrıntıları ne anlama gelir?

- **Gömülü**, PDF'nin bir yazı tipi programı akışı veya Type 3 yazı tipi için glif tanımları içerdiği anlamına gelir. Her glifin çalıştığını garanti etmez. Helvetica gibi standart bir yazı tipi bile gömülü değilse başka bir yazı tipiyle değiştirilebilir.
- `ABCDEF+MyFont` içindeki `ABCDEF+` gibi bir **alt küme öneki**, dışa aktarma sırasında yalnızca seçili gliflerin dahil edildiğini düşündürür. Alt küme gömülü olabilir. Yalnızca ada bakarak hangi gliflerin bulunduğu kanıtlanamaz.
- **ToUnicode**, karakter kodlarından Unicode metnine açık bir eşleme olduğunu gösterir. Bu eşleme olmadan da diğer kodlamalar sayesinde kopyalama çalışabilir. Sonucu kontrol etmek için [metni çıkarmayı](../pdf-text-extractor/) deneyin.

## Liste neden yazdırılan sayfadan farklı olabilir?

Denetleyici sayfa kaynaklarını ve iç içe Form XObject nesnelerini izler. Paylaşılan bir kaynak, onu hiç çizmeyen sayfalarda listelenebilir. Açıklama görünümleri veya desenler aranmaz. Taranmış sayfalarda ve ana hatlara dönüştürülmüş harflerde hiç yazı tipi kaynağı bulunmayabilir.

Kesim ölçüleri için [PDF taşma payı denetleyicisini](../pdf-bleed-checker/), arşivleme gereksinimleri için [PDF/A doğrulamasını](../validate-pdfa/) kullanın. Yalnızca yazı tipi listesi baskıya hazır olunduğunu veya uyumluluğu doğrulamaz.
