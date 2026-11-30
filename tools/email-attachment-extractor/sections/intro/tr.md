## Kaydedilmiş e-postaların eklerini çıkarın

Gömülü dosyalarını görmek için bir EML, EMLX veya MSG e-postası açın. Bir eki tek başına indirin ya da birkaç dosya seçip bir ZIP oluşturun. Her şey tarayıcınızda kalır; yükleme yapılmaz ve uzak içerik alınmaz.

## İhtiyacınız olan dosyaları seçin

Normal ekler, satır içi ileti kaynakları ve ekli e-postalar ayrı etiketlerle gösterilir. Satır içi kaynaklar başlangıçta seçili değildir, ancak bunları dahil edebilirsiniz. Boş ekler geçerli boş dosyalar olarak kalır. Düzenlenen indirme adları güvenli olmayan adları ve ad çakışmalarını önlerken özgün adlar görünür kalır.

Ekli RFC 822 e-postaları EML dosyası olarak indirilir. Ekli Outlook iletileri bağımsız MSG dosyaları olarak kaydedilir. Ekler dosya olarak indirilir; bu araç içeriklerini önizlemez veya çalıştırmaz.

## MBOX arşivindeki ekleri dışa aktarın

Gmail’den (Google Takeout ile), Thunderbird’den veya Apple Mail’den aldığınız `.mbox` dosyasını açın. İndirdiğiniz dosya bir ZIP arşiviyse önce içindeki MBOX dosyasını çıkarın. Araç tüm posta kutusunu okur ve her iletinin eklerini ZIP arşivinde ayrı bir klasöre koyar. Klasör adlarında iletinin sıra numarası ve konusu yer alır. Böylece farklı iletilerdeki aynı adlı dosyalar ayrı kalır.

ZIP arşivine normal ekler ve ekli e-postalar dahil edilir. İmza görselleri gibi satır içi kaynaklar özgün iletide kalır. Sonuç ekranı, tamamı okunamadığı için kaç e-postanın atlandığını gösterir. Önce iletileri tek tek kontrol etmek için arşivi [MBOX Görüntüleyici](../mbox-viewer/) aracında açın.

## Desteklenen e-postalar ve sınırlamalar

Ekleri gömülü, eksiksiz ve şifrelenmemiş bir e-posta kullanın. Ayrı saklanan Apple Mail kaynakları, dışarıya bağlantılı dosyalar, eksik iletiler ve okunamayan ekler çıkarılamaz. Ekleri okunabiliyorsa e-posta gövdesinin okunamaması eklerin çıkarılmasını engellemez. Gönderen kimliği, teslimat ve dijital imzalar doğrulanmaz.

Nelerin işlenebileceğini tarayıcı belleği ve desteklenen biçimler belirler; sabit bir dosya boyutu veya ek sayısı kotası yoktur. İletiyi okumak için [E-posta Görüntüleyici](/tools/email-viewer/) aracını kullanın. Bunun yerine ileti gövdesini kaydetmek için [E-postadan HTML / Metne Dönüştürücü](/tools/email-content-export/) aracını kullanın.
