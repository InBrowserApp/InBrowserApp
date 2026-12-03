## Outlook PST arşivinden bir posta klasörünü MBOX’a dönüştürme

Bir Outlook Veri Dosyası (`.pst`) seçin veya buraya sürükleyip bırakın. Gelen Kutusu ya da Gönderilmiş Öğeler gibi bir posta klasörü seçin ve **MBOX olarak dışa aktar** düğmesine tıklayın. Hazır olduğunda `.mbox` dosyasını indirin. Her MBOX dosyası, doğrudan seçtiğiniz klasörde bulunan iletileri içerir. Bir alt klasörü taşımak için onu seçip dışa aktarma işlemini tekrarlayın. Önce küçük bir klasörle başlayıp kalan klasörleri taşımadan önce sonucu yeni posta uygulamanızda kontrol edebilirsiniz.

PST dosyası oluşturmak için Windows’ta klasik Outlook’u açın ve **Dosya → Aç ve Dışarı Aktar → İçeri/Dışarı Aktar → Dosyaya aktar → Outlook Veri Dosyası (.pst)** yolunu izleyin. Yedeklenecek klasörü seçin. Alt klasörleri daha sonra tek tek dışa aktarmak istiyorsanız yedeğe dahil edin. Elinizde zaten bir PST yedeği varsa doğrudan burada açabilirsiniz.

## MBOX dosyasını Apple Mail veya Thunderbird’e aktarma

- **Mac’te Apple Mail:** Mail uygulamasında **Dosya → Posta Kutularını İçe Aktar** seçeneğini açın. **Mbox biçimindeki dosyalar** seçeneğini ve ardından indirdiğiniz dosyayı seçin. İçe aktarılan iletileri kenar çubuğundaki **İçe Aktar** posta kutusunda bulabilir ve dilediğiniz posta kutusuna taşıyabilirsiniz.
- **Thunderbird:** [ImportExportTools NG eklentisini](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) yükleyin. **Yerel Klasörler** bölümünde hedef klasöre sağ tıklayın, eklentinin menüsünü açın ve MBOX dosyası içe aktarma seçeneğini seçin.

İçe aktarmadan önce iletileri kontrol etmek için dosyayı [MBOX Görüntüleyici](../mbox-viewer/) ile açabilirsiniz. Her ileti için ayrı bir dosyaya ihtiyacınız varsa [MBOX’tan EML’ye Dönüştürücü](../mbox-to-eml-converter/) aracını kullanın.

## Dışa aktarılan posta dosyasında neler var?

MBOX, birden fazla iletiyi tek bir dosyada saklar. Dönüştürücü her iletiyi PST’den yeniden oluşturur. Varsa kayıtlı tarihleri, okunabilen düz metni ve HTML içeriğini, ayrıca iletiyle birlikte kaydedilmiş dosya eklerini içerir. Kişiler, takvim kayıtları ve görevler PST’de kalır. Outlook kategorileri ve kuralları Outlook’ta kalır. Kayıtlı tarih ve saatler UTC olarak yazılır. Gömülü Outlook öğeleri ve gövdesi yalnızca RTF biçiminde kaydedilmiş iletiler eksik olabilir. Dönüştürücü eksik içerik bildirirse dışa aktarılan dosyayı yedek olarak kullanmadan önce klasörü özgün arşivle karşılaştırın.

Tarayıcı PST’yi okur ve MBOX dosyasını cihazınızda oluşturur. Elinizdeki arşivi dönüştürmek için oturum açmanız veya Outlook’u yüklemeniz gerekmez. Arşiv büyükse daha küçük bir posta klasörüyle başlayın. Elinizde OST önbellek dosyası varsa önce Outlook’tan PST olarak dışa aktarın.
