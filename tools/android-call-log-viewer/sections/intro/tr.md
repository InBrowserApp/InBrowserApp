## Android çağrı geçmişi yedeği nasıl görüntülenir?

SyncTech’in **SMS Backup & Restore** uygulamasında yedek alırken çağrı kayıtlarını da dahil edin. Çağrı geçmişi XML dosyasını bu cihaza kopyalayıp burada açın. ZIP arşiviniz varsa önce içindeki dosyaları çıkarın. En fazla 32 MiB boyutunda, en çok 100000 çağrı içeren ve UTF-8 olarak kodlanmış bir XML dosyası seçin. Ayrı kaydedilen mesaj dosyası için [SMS yedeğini CSV’ye dönüştürme aracını](/tr/tools/sms-backup-to-csv-converter/) kullanın.

## Cevapsız çağrıları veya toplam konuşma süresini bulma

En yeni çağrılar en üstte görünür. Kişi adına veya telefon numarasına göre arama yapıp çağrı türünü seçin. Örneğin, belirli bir numaradan gelen ve yanıtlamadığınız aramaları görmek için “Cevapsız” seçeneğini kullanın. Reddedilen ve engellenen çağrılar ayrı kategorilerdedir. Eski yedeklerde gizli numaraların alanı boş olabilir veya bu alanda negatif bir kod görünebilir.

Çağrı sayısı ve toplam süre, tekrarlanan kayıtlar dahil tüm eşleşmeleri kapsar. Süreler saat, dakika ve saniye olarak gösterilir. 90 ve 45 saniye süren iki giden çağrının toplam süresi `00:02:15` olur. Toplam süre, operatörünüzün ücretlendirme kuralları uygulanmadan kayıtlı süreler üzerinden hesaplanır. Saatler UTC olarak gösterildiği için tarih telefonunuzdakinden farklı olabilir.

## Çağrı kayıtlarını elektronik tabloya aktarma

Filtrelenmiş listeyi UTF-8 kodlamalı CSV olarak indirin. Her satırda UTC tarih ve saati, milisaniye cinsinden özgün Unix zaman damgası, numara, kişi adı, çağrı türü ve kodu, saniye cinsinden süre ve varsa arayan kimliğinin gösterim kodu yer alır. SIM kimlikleri ve numara çevrildikten sonra tuşlanan rakamlar dahil edilmez. Kaynak alanlar için [SyncTech’in XML alanı tanımlarına](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) bakın.

Baştaki sıfırları korumak için telefon numaralarını metin olarak içe aktarın. Artı işaretiyle başlayan numaralar dahil, formül olarak yorumlanabilecek hücrelerin başına koruma amacıyla tek tırnak eklenir. Tüm işlemler bu tarayıcıda yapılır. İndirdiğiniz dosyayı gizli tutun veya paylaşmadan önce [hassas bilgi içeren sütunları maskeleyin](/tr/tools/csv-column-redactor/).
