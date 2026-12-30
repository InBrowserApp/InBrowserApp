## Bir posta kutusunu elektronik tabloya aktarın

Postalarınızda aranabilir bir dizin oluşturmak için bir MBOX dosyası seçin. Önizleme en fazla on ileti gösterir. Posta kutusunun tamamını gönderene göre filtrelemek veya belirli bir konuya sahip tüm yanıtları bulmak için CSV dosyasını indirin. Birden fazla ileti aynı konuşmaya ait olsa bile her ileti dosya sırasına göre ayrı bir satırda yer alır.

- **Gmail:** Google Takeout arşivini çıkarın ve Mail klasöründeki bir `.mbox` dosyasını seçin.
- **Thunderbird:** Bir MBOX klasörü için örneğin `Inbox` adlı dosyayı seçin. Buna karşılık gelen `Inbox.msf` yalnızca bir dizindir.
- **Apple Mail:** Dışa aktarılan `.mbox` klasörünü açın ve `mbox` adlı dosyayı seçin.

## CSV içeriği

Beş sütun adı tüm dillerde aynı kalır. `Date`, başlık metnini ve saat dilimini korur. `From` ve `To`, adları ve adresleri içerir. `Subject` kodu çözülmüş konuyu içerir; `Message-ID` ise aynı e-postanın kopyalarını belirlemeye yardımcı olabilir. Eksik değerler boş kalır. Örneğin iki kişiye gönderilen bir iletinin iki alıcısı da tek hücrede yer alır.

Dosyayı virgül ayırıcısıyla UTF-8 olarak içe aktarın. Tarihleri yazıldıkları gibi korumak için metin sütunlarını seçin. Kesme işareti, elektronik tablo formülü olarak yorumlanabilecek metni korur. CSV yine de özel adresleri ve konuları açığa çıkarabilir.

Sayıyı e-posta uygulamanızdaki tek tek iletilerin sayısıyla karşılaştırın. Bozuk ayırıcılar bazı iletilerin atlanmasına neden olabilir. Her iletinin en fazla 64 KiB boyutundaki üst bilgileri okunur.

İleti gövdeleri ve ekler dahil edilmez. E-postanın tamamını okumak için [MBOX görüntüleyiciyi](../mbox-viewer/) kullanın. Ayrı EML, EMLX veya MSG dosyaları için [e-postadan CSV'ye dönüştürücüyü](../email-to-csv-converter/) kullanın.
