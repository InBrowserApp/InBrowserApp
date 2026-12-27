## PDF dosyasından yazı tipleri nasıl çıkarılır?

Sayfa kaynaklarında ve iç içe formlarda gömülü yazı tipi programlarını bulmak için bir PDF seçin. Tek bir dosya indirin veya birden fazla dosyayı birlikte ZIP olarak kaydedin. Araç PDF'yi yerel olarak okur; yazı tiplerini yüklemez veya işlemez. Bir yazı tipini yalnızca lisansı ve izinleriniz elveriyorsa çıkarın veya yeniden kullanın.

Örneğin iki sayfa aynı gömülü yazı tipine başvurabilir. Paylaşılan akış için tek bir dosya alırsınız. Aynı yazı tipi adına sahip ayrı akışlara farklı numaralı dosya adları verilir; böylece ZIP içinde birbirlerinin üzerine yazılmaz.

## Alt küme öneki ne anlama gelir?

`ABCDEF+ExampleSans` gibi bir ad, PDF'nin bir alt küme içerdiğini düşündürür. Dışa aktarma sırasında yalnızca belgeyi görüntülemek için gereken glifler kaydedilmiş olabilir. Bu verileri çıkarmak eksik harfleri geri getiremez veya özgün karakter eşlemesini yeniden oluşturamaz. Öneki olmayan bir dosya bile eksik olabilir.

- **TrueType ve OpenType** dosyaları `.ttf` veya `.otf` uzantısını kullanır. PDF, masaüstü uygulamalarının gerektirdiği tabloları içermeyebilir. Güvenilir bir dosyayı [yazı tipi dosyası görüntüleyicisinde](../font-file-viewer/) inceleyin.
- **CFF ve Type 1** programları, uzman araçlar için ham `.cff` ve `.type1` verileri olarak kaydedilir. OpenType biçimine dönüştürülmez veya PFB dosyası olarak paketlenmezler.

## Bazı yazı tipleri neden eksik?

PDF, okuyucunun cihazındaki yazı tiplerine başvurabilir, harfleri yollar olarak çizebilir veya bir tarama içerebilir. Type 3 yazı tipleri glifleri PDF çizim komutlarıyla tanımlar ve ayrı bir yazı tipi dosyasına sahip değildir. Sayfa başvurularını ve gömme durumunu [PDF yazı tipi denetleyicisiyle](../pdf-font-checker/) kontrol edin. Sözcükleri kopyalamak için [PDF metin çıkarıcısını](../pdf-text-extractor/) kullanın.

Araç sıkıştırılmamış ve Flate ile sıkıştırılmış yazı tipi akışlarını destekler. Desteklenmeyen kodlamaları atlar ve şifrelenmiş PDF dosyalarını açmaz. Sınırlar PDF başına 32 MiB, 2.000 sayfa, 200 farklı yazı tipi akışı ve toplam 64 MiB çözülmüş yazı tipi verisidir.
