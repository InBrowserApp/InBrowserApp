## WordPress yazıları Markdown olarak nasıl dışa aktarılır?

WordPress yönetim panelinde **Araçlar → Dışa aktar** yolunu izleyin. Tüm içeriği, yazıları veya sayfaları seçip dışa aktarım dosyasını indirin. WordPress bu XML biçimini **WXR** (WordPress eXtended RSS) olarak adlandırır. ZIP dosyası aldıysanız önce arşivi çıkarın ve XML dosyalarını tek tek açın. Büyük sitelerde yazıları tarih aralığına göre dışa aktarın.

Bir yazının veya sayfanın Markdown kaynak metnini önizlemek için başlığa göre arama yapın. Metni kopyalayabilir, tek bir `.md` dosyası indirebilir veya dönüştürülen tüm dosyaları bir ZIP arşivine kaydedebilirsiniz. Arama yalnızca önizleme listesini değiştirir.

## Her dosyada neler var?

Dosyanın başındaki YAML bölümünde varsa başlık, içerik türü, özgün kısa ad, yayımlanma tarihi, kategoriler ve etiketler saklanır. Örneğin kısa adı `river-walk` olan bir yazı `1-river-walk.md` dosyasına dönüşebilir. Sayısal ön ek, kısa adları aynı olan dosyaları birbirinden ayırır.

Kaydedilen içerikteki başlıklar, listeler, vurgular, bağlantılar ve kodlar dönüştürülür. Örneğin `<h2>Rota</h2>` başlığı `## Rota` olur. Kısa kodları, özel blokları, tabloları ve gömülü içerikleri elle kontrol edin. Dönüştürücü WordPress eklentilerini çalıştıramaz veya temayı yeniden oluşturamaz.

## ZIP dışında neler kalır?

Yalnızca yayımlanmış ve parola koruması olmayan yazılar ve sayfalar dahil edilir. Taslaklar, özel yazılar, ekler ve özel yazı türleri atlanan öğeler arasında sayılır. Yorumlar, parolalar ve özel alanlar dahil edilmez.

Görsel bağlantıları özgün konumları göstermeye devam eder. Siteyi kapatmadan önce ortam dosyalarını ayrıca yedekleyin. Dosyayı yayımlamadan veya uzak sunuculardan görsel yükleyen bir görüntüleyicide açmadan önce Markdown metnini ve bağlantıları kontrol edin. Dosyaları taşıdıktan sonra [Markdown yerel bağlantı denetleyicisini](/tr/tools/markdown-local-link-checker/), tek bir HTML parçası için ise [HTML’den Markdown’a dönüştürücüyü](/tr/tools/html-to-markdown-converter/) kullanın.
