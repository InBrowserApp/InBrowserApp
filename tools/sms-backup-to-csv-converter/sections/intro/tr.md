## Android kısa mesajları elektronik tabloya aktarma

SyncTech'in SMS Backup & Restore uygulamasının oluşturduğu **mesaj XML** dosyasını seçin. Yedek ZIP içindeyse önce XML'i çıkarın. Arama kayıtları, telefon veritabanları ve ekran görüntüleri farklı biçimler kullanır. Araç en fazla 64 MiB ve 100.000 mesaj içeren yerel bir UTF-8 XML dosyasını okur.

Önizlemeyi kontrol edip CSV'yi indirin. UTF-8 ve virgül ayırıcıyla içe aktarın. Baştaki sıfırları, artı işaretlerini ve uzun sayıları korumak için telefon numarası ve zaman damgası sütunlarını **metin** yapın. Dosyayı [CSV Düzenleyicide](/tr/tools/csv-editor/) de açabilirsiniz.

## Her satır ne içerir?

Dönüştürücü [SyncTech XML alan tanımlarını](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) izler. Her SMS veya MMS dosya sırasına göre bir satır olur. Tekrarlanan mesajlar korunur.

- `date_ms`, milisaniye cinsinden özgün zaman damgasıdır. Örneğin `1704067200000`, `date_utc` içinde `2024-01-01T00:00:00.000Z` olur.
- `kind`, SMS ve MMS'i ayırır. `box`, Android posta kutusu kodunu kullanır: alınanlar 1, gönderilenler 2 ve taslaklar 3. `read`, okunmuş için 1, okunmamış için 0 kullanır.
- `address` ve `contact_name` yedekten gelir. İsimler eksik olabilir. Grup MMS için ayrı gönderen ve alıcı sütunlarını kullanın. Kişi adları konumlarına göre adreslerle eşleşmeyebilir.

## Bir MMS neden metinsiz olabilir?

Dönüştürücü düz metin parçalarını satır sonlarıyla birleştirir. Yalnızca fotoğraf içeren MMS de boş gövdeli bir satır alır. Medya ve sunum verileri hariç tutulur. Büyük yedeklerde medyasız daha küçük bir yedek oluşturun veya daha az konuşma seçin.

İşleme bu tarayıcıda kalır. Elektronik tablo formülü olarak yorumlanabilecek hücrelere koruyucu kesme işareti eklenir. Geri yükleme için özgün XML'i saklayın ve indirilen CSV'yi özgün mesajlar gibi koruyun.
