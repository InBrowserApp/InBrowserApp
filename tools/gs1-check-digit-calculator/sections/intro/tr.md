## Eksik kontrol basamağını hesaplama

Tam numaranın biçimini seçin. Baştaki sıfırlar dahil, her satıra bir tanımlayıcı yapıştırın. Örneğin **GTIN-13 (EAN-13) / GLN** seçip `400638133393` girin. Hesaplayıcı `1` ekleyerek `4006381333931` sonucunu verir. Son basamağı kontrol etmek için numaranın tamamını girin.

12 basamaklı bir numara, tam bir UPC-A veya EAN-13’ün ilk 12 basamağı olabilir. Yapılacak işlemi seçilen biçim belirler. Karışık biçimli bir listede her biçimi ayrı kontrol edin.

## Hangi GS1 biçimini seçmeliyim?

- **GTIN-8 (EAN-8)**: 7 basamak ve bir kontrol basamağı kullanır. Sıkıştırılmış UPC-E farklı kurallara uyar.
- **GTIN-12 (UPC-A)**: 11 basamak ve bir kontrol basamağı kullanır.
- **GTIN-13 (EAN-13)** ve **GLN**: 12 basamak ve bir kontrol basamağı kullanır. GLN bir tarafı veya konumu tanımlar.
- **GTIN-14**: 13 basamak ve bir kontrol basamağı kullanır; genellikle bir ürün kolisini tanımlar.
- **SSCC**: Palet gibi bir lojistik birimi tanımlamak için 17 basamak ve bir kontrol basamağı kullanır. Uygulama tanımlayıcısı `(00)` değerini girmeyin.

## GS1 kontrol basamağı nasıl çalışır?

Kontrol basamağından **önceki** en sağdaki basamaktan başlayarak rakamları sırayla 3 ve 1 ile çarpın ve sonuçları toplayın. `400638133393` için toplam 89’dur. 1 eklenince bir sonraki on katı olan 90 elde edilir. Toplam zaten sıfırla bitiyorsa kontrol basamağı 0’dır.

Uyuşmazlık herhangi bir konumdan kaynaklanabilir. Değiştirmeden önce numaranın tamamını kaynakla karşılaştırın. Kontrol basamağının doğru olması, numaranın GS1 tarafından verildiğini veya belirli bir şirkete ait olduğunu kanıtlamaz.

Sonuçları bir hesap tablosuna yapıştırırken baştaki sıfırları ve uzun numaraları korumak için hedef sütunu metin olarak biçimlendirin. Barkod çizmek için [barkod oluşturucuyu](/tr/tools/barcode-generator/), taramadaki alanları ayırmak için [GS1 barkod ayrıştırıcısını](/tr/tools/gs1-barcode-parser/) kullanın.
