## Excel'de QIF dosyası nasıl açılır?

Bir Quicken Interchange Format dosyası seçin veya örneği deneyin. Tarihleri, alacaklıları ve tutarları kontrol edip CSV dosyasını indirin. Dönüştürme tarayıcınızda gerçekleşir; banka girişi gerekmez.

Excel'de **Veri → Metinden/CSV'den** ile dosyayı içeri aktarın. UTF-8 ve ayırıcı olarak virgül seçin. Tarih sırası belirsizse tarihleri metin olarak içeri aktarın: `03/04/2025`, 4 Mart veya 3 Nisan anlamına gelebilir. Tutarlar için kaynak hesaptaki ondalık ve binlik ayırıcıları kullanın. CSV doğrudan açıldığında elektronik tablo bu değerleri değiştirebilir.

## Bölünmüş işlemlere ne olur?

Bir QIF kaydı `^` ile biter. D satırı tarihi, P alacaklıyı, T toplam tutarı içerir. **−45.00** tutarındaki bir alışveriş −30.00 market ve −15.00 ev malzemesi olarak bölünürse CSV'de tutarı −45.00 olan tek satır bulunur. Bölünme ayrıntıları hücresi kategori, not ve tutar satırlarını birlikte tutar. Tutar sütununun toplamı alışverişi bir kez sayar.

## Desteklenen hesaplar ve sınırlar

Banka, nakit, kredi kartı, varlık veya borç hesabı dışa aktarımlarını kullanın. Dönüştürücü varsa hesap adlarını okur ve kategori gibi listeleri atlar. Yatırım işlemlerini ayrı dışa aktarın. Bu, tüm Quicken ayarlarının yedeği değil, bir işlem tablosudur; özgün dosyayı saklayın.

Dosya en fazla 50.000 işlem ve 8 MiB içerebilir. BOM ile veya BOM olmadan UTF-8 ve BOM ile UTF-16 desteklenir. UTF-8 çözümlemesi başarısız olursa Windows-1252 önizlemesini dikkatle kontrol edin. Elektronik tablo formülüne benzeyen metnin başına kesme işareti eklenebilir. Diğer hesap dökümü biçimleri için [OFX veya QFX'ten Excel'e dönüştürücüyü](../ofx-to-excel/) kullanın. İçe aktarmadan önce sütunları düzenlemek için [CSV düzenleyiciyi](../csv-editor/) açın.
