## Bir dosya .gz olarak nasıl sıkıştırılır?

Bir dosya seçin veya kesik çizgili kutuya bırakın. Sıkıştırma otomatik olarak başlar. Boyutları karşılaştırın ve sonucu indirin. Örneğin `access.log`, `access.log.gz` olur. Orijinal dosya değişmeden kalır.

Gzip kayıpsız sıkıştırma yapar. Dosya açıldığında satır sonları ve orijinal metin kodlaması da dahil olmak üzere her bayt geri yüklenir. İndirilen dosyanın adı orijinal uzantıyı korur, ancak bu araç kaynak dosya adını gzip başlığına yazmaz. Bir `.gz` dosyasını açmak için [Arşiv Görüntüleyici](/tr/tools/archive-viewer/) aracını kullanın veya terminalde `gunzip access.log.gz` komutunu çalıştırın.

## Gzip ne zaman yer kazandırır?

Günlükler, CSV dışa aktarımları, JSON ve web kaynakları sıklıkla tekrar eden metin içerir. Gzip, tekrarlanan dizileri verimli biçimde kodlamak için DEFLATE kullanır. 10 MB boyutundaki bir CSV 2 MB boyutuna sıkışırsa 8 MB, yani %80 yer kazanırsınız. Gzip bir başlık ve son bilgi eklediğinden çok küçük bir dosyanın boyutu artabilir. JPEG görselleri, videolar ve ZIP arşivleri zaten sıkıştırılmıştır ve genellikle çok az küçülür.

Dosyalar yerel olarak işlenir. Tarayıcının sıkıştırılmış sonuç için alana ihtiyacı vardır; bu nedenle çok büyük dosyalar cihazınızın kullanılabilir kaynaklarını aşabilir.

## Gzip, ZIP veya TAR.GZ?

Bir hizmet tek bir `.gz` dosyası istediğinde gzip kullanın. Birden fazla dosyayı adları ve klasörleriyle paylaşmak için [ZIP Oluşturucu](/tr/tools/zip-creator/) aracını kullanın. `.tar.gz` oluşturmak için önce dosyaları bir TAR arşivinde toplayın, ardından `.tar` dosyasını burada sıkıştırın. Bir ZIP dosyasını `.gz` olarak yeniden adlandırmak dosyayı dönüştürmez.
