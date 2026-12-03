## Teslimden veya sinema sunucusuna yüklemeden önce DCP klasörünü denetleyin

**DCP klasörünü seç** düğmesine basın ve `ASSETMAP` veya `ASSETMAP.xml` dosyasının bulunduğu klasörü seçin. Denetleyici, AssetMap'i kullanarak öğe kimliklerini dosya yollarıyla eşleştirir. Paketleme listelerini (PKL) ve kompozisyon oynatma listelerini (CPL) okur, eksik dosyaları ve boyutu uyuşmayan dosyaları gösterir. XML dosyaları ve dosya boyutları cihazınızda okunur.

Program adını, gösterim süresini, makara sayısını ve CPL'de belirtilen ses dillerini görmek için listeden bir kompozisyon açın. Gösterim süresi, her makaranın kurgu birimi hızına ve oynatılabilir süresine göre hesaplanır. CPL'de ses dili bilgisi yoksa denetleyicide “Belirtilmemiş” yazar.

## CPL XML dosyası tek başına nasıl görüntülenir?

Size yalnızca kompozisyon oynatma listesi gönderildiyse veya sadece program bilgilerini görmek istiyorsanız **CPL XML dosyasını aç** düğmesine basın. Dosya referanslarını izlemek ve dosya boyutlarını karşılaştırmak için DCP klasörünün tamamını açın. SMPTE ve Interop bildirim biçimleri desteklenir.

## Ek bir DCP'de bazı öğeler neden eksik görünebilir?

Bir sürüm dosyası (VF), orijinal sürümde (OV) bulunan görüntü, ses veya altyazı öğelerine başvurabilir. Gönderici bir VF teslim ettiyse hangi OV'nin gerektiğini doğrulayın ve ikisinin de sinema sunucusuna yüklenebilir durumda olduğunu kontrol edin. Teslimatın tek başına kullanılabilmesi gerekiyorsa eksik dosyanın yolunu veya öğe kimliğini göndericiye bildirin. Böylece ilgili dosyayı tekrar gönderebilir.

Klasör denetimi, bildirim dosyalarındaki referansları, dosyaların mevcut olup olmadığını ve belirtilen boyutları kapsar. Özet değerlerini ve KDM anahtarlarını doğrulamak veya oynatma uyumluluğunu kontrol etmek için kapsamlı bir DCP doğrulayıcısı kullanın ya da sinema sunucusunda yükleme testi yapın.
