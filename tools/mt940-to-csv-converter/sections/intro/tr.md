## MT940 ekstresini Excel'de açma

Genellikle `.sta`, `.mt940` veya `.txt` olarak kaydedilen düz metin SWIFT MT940 banka ekstresi seçin. Önizlemeyi kontrol edin ve CSV'yi indirin. Dönüştürme tarayıcınızda gerçekleşir. Mümkünse UTF-8 kullanın. Araç farklı bir kodlama algılarsa Windows-1252'yi dener. İsimleri ve aksanları aslıyla karşılaştırın.

Excel'de CSV'yi UTF-8 ve virgül ayırıcıyla içe aktarın. Baştaki sıfırları korumak için hesapları, tarihleri ve referansları **Metin** olarak ayarlayın. Tutarlarda ondalık nokta kullanılır. Toplamadan önce hesap ve para birimine göre filtreleyin.

## İşlemler nasıl okunur?

Her `:61:` girişi bir satır oluşturur. Hesap sahibinin açısından `D12,50` borç kaydı **-12.50**, `C25,00` alacak kaydı **25.00** olur. Ters borç (`RD`) pozitif, ters alacak (`RC`) negatiftir. Açılış ve kapanış bakiyeleri dahil edilmez.

- `:25:` hesabı tanımlar. Açılış bakiyesi ekstrenin para birimini sağlar.
- Valör tarihi **YYMMDD**, isteğe bağlı kayıt tarihi **MMDD** biçiminde kalır. Dosya yüzyılı belirtmez.
- CSV işlem kodunu, referansları ve varsa `:86:` ayrıntılarını korur. Bu ayrıntılardaki bankaya özgü kodlar metin olarak kalır. Baştaki kesme işareti elektronik tablo formülüne benzeyen metni koruyabilir.

## Hangi dosyalar desteklenir?

`:60F:` veya `:60M:` açılış bakiyesi ve `:62F:` veya `:62M:` kapanış bakiyesi içeren tam ekstreler kullanın. Sınır 8 MiB ve 50.000 işlemdir. Dönüştürücü bakiyeleri mutabıklaştırmaz veya MT942 gün içi raporlarını işlemez. Doğrulama için özgün ekstrenizi saklayın.

ISO 20022 XML ekstreleri için [CAMT.053'ten CSV'ye](/tr/tools/camt-to-csv-converter/) aracını kullanın. Çalışma kitabı oluşturmak için [CSV'den XLSX'e](/tr/tools/csv-to-xlsx-converter/) aracını kullanın.
