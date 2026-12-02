## PDF’deki dijital imzalar nasıl kontrol edilir?

Size gönderilen sözleşme, fatura veya rapor gibi bir PDF seçin. Kontrol otomatik olarak başlar ve gömülü her dijital imza veya belge zaman damgası için bir sonuç gösterir. PDF dosyanız tarayıcınızda kalır. Sertifikaya dayalı bir imzanın sonuçlarda nasıl göründüğünü görmek için **İmzalı bir PDF deneyin** seçeneğini kullanın.

## Bütünlük sonucu ne anlama gelir?

**İmzalanan içeriğin bütünlüğü doğrulandı**, kriptografik imzanın PDF’nin güncel sürümüyle eşleştiği anlamına gelir. **İmzadan sonra değişiklik var**, imzanın önceki bir imzalı sürümle eşleştiğini ve dosyanın sonradan eklenmiş veriler içerdiğini gösterir. Başka bir imza, form güncellemesi veya ek doğrulama bilgileri yeni bir sürüm oluşturabilir. Birden çok kez imzalanan belgelerde her imzanın sonucunu inceleyin.

**İmza verilerle eşleşmiyor**, imzalanan baytların veya imza verilerinin bütünlük denetiminden geçemediği anlamına gelir. Desteklenmeyen imzalar veya eksik doğrulama verileri için ayrı bir sonuç gösterilir. **Dijital imza bulunamadı** sonucunu görseniz de PDF, görünür bir imza görseli veya boş bir imza alanı içerebilir.

## İmzalama sertifikası ve parmak izi nasıl okunur?

Sertifika sahibini, sertifikayı veren kuruluşu, geçerlilik tarihlerini ve varsa SHA-256 parmak izini görmek için **İmza ayrıntıları** bölümünü açın. Sertifika imzalı dosyaya dahil edilir. Sertifikanın kime ait olduğunu ve iptal edilip edilmediğini öğrenmek için güvenilir bir kaynaktan gelen sertifikayla karşılaştırın ve kuruluşunuzun sertifika kontrollerini uygulayın. PDF’de kayıtlı imzalama zamanı, imzalayan kişinin cihazındaki saatten alınmış olabilir.

## Hangi PDF imza biçimlerini kontrol edebilirim?

Araç, ayrık CMS veya PKCS#7 imzalarını, `ETSI.CAdES.detached` kullanan PAdES imzalarını ve RFC 3161 belge zaman damgalarını kontrol eder. Belge zaman damgası bir PDF sürümünü zaman damgası hizmetinin kaydettiği zamana bağlar. Sertifikanın güvenilirliği ve iptal durumu ayrıca doğrulanmalıdır.
