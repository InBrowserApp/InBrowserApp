## OFX veya QFX dosyası Excel’e nasıl dönüştürülür?

Bankanızdan veya kartı veren kuruluştan OFX ya da Quicken QFX biçiminde bir ekstre indirip burada açın. Önizlemede işlem tarihlerini, açıklamaları, para birimlerini ve tutarların artı veya eksi işaretlerini kontrol edin. Filtrelenebilir bir .xlsx çalışma kitabı için **Excel dosyasını indir** seçeneğini kullanın. Muhasebe uygulamanıza aktarabileceğiniz UTF-8 kodlamalı bir metin dosyası için **CSV dosyasını indir** seçeneğini kullanın.

Dönüştürücü OFX 1.x ve 2.x dosyalarını ve aynı ekstre biçimini kullanan QFX dosyalarını okur. Banka hesabına veya kredi kartına işlenmiş hareketler dosyadaki sıralarıyla aktarılır. Dosya birden fazla hesaba ait ekstre içeriyorsa hesap, banka ve şube sütunları işlemleri ayırt etmeye yardımcı olur.

## Elektronik tabloda hangi bilgiler yer alır?

Her işlem ayrı bir satırda gösterilir. Varsa işlemin banka tarafından hesaba işlendiği tarih, açıklama, tutar, para birimi, hesap kimliği, banka kimliği, şube kodu, hesap türü, işlem türü, not ve işlem kimliği dışa aktarılır. Tutarların orijinal işaretleri ve para birimleri korunur. Ekstrede bakiye varsa hesabın belirli bir tarihteki durumunu gösterir. İşlem tablosunda hesap hareketleri yer alır.

Excel çalışma kitabında başlık satırından filtre uygulayabilir, işlemleri tarihe göre sıralayabilir ve tutarları toplayabilirsiniz. CSV dosyasını Excel’e aktarırken baştaki sıfırların korunması için hesap ve işlem kimliği sütunlarını metin olarak içe aktarın. Hesap mutabakatından önce tarihi veya tutarı eksik olan satırları orijinal ekstreyle karşılaştırın.

## Banka ekstrelerinizi tarayıcıda dönüştürün

Dönüştürücü dosyanızı tarayıcınızda yerel olarak okur. Ekstre işlem boyunca cihazınızda kalır. Çıktının nasıl göründüğünü incelemek için önce örnek ekstreyi deneyebilirsiniz. Ters yönde dönüşüm için ilgili CSV’den OFX’e veya Excel’den OFX’e dönüştürme aracını kullanın.
