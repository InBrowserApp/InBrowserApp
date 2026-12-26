## CAMT.053 hesap dökümünü Excel'de nasıl açarım?

Bankanızdan aldığınız **CAMT.053 XML** hesap dökümünü seçin veya örneği deneyin. Önizlemede hesabı, tarihleri ve tutarları kontrol edip CSV dosyasını indirin. Excel'de UTF-8 ve virgül ayırıcıyla içeri aktarın. Baştaki sıfırları korumak için hesap ve referans sütunlarını **Metin** olarak ayarlayın. Elektronik tablonuz ondalık virgül kullanıyorsa tutarları içeri aktarırken ondalık noktayı okuyan bir yerel ayar seçin.

## CSV'de hangi işlemler görünür?

Her banka kaydı (`Ntry`) bir satır olur. EUR 1250.00 alacak **1250.00**, EUR 48.75 borç ise **-48.75** olarak görünür. Para birimi ayrı bir sütundadır. Tutarları toplamadan önce hesap, para birimi ve kayıt durumuna göre filtreleyin. Açılış ve kapanış bakiyeleri dahil edilmez.

Toplu ödeme, bir kayıt altında birden fazla işlem ayrıntısı içerebilir. Dönüştürücü bankanın toplamını bir kez tutar ve mevcut adları ve ödeme ayrıntılarını aynı satırda birleştirir. İşlem tarihi bankanın kaydı işlediği günü belirtir. Valör tarihi faiz hesaplarında kullanılır.

## Hangi dosyaları kullanabilirim?

`BkToCstmrStmt` mesajı içeren sıkıştırılmamış UTF-8 ISO 20022 banka hesap dökümü kullanın. CAMT.052 raporları, CAMT.054 bildirimleri ve ödeme talimatları farklı mesajlardır. CSV bir özettir. Mutabakat ve bankaya özgü ayrıntılar için XML dosyasını saklayın.

Diğer banka dışa aktarımları için [OFX'ten Excel'e](../ofx-to-excel/) veya [QIF'ten CSV'ye](../qif-to-csv-converter/) dönüştürücüyü deneyin.
