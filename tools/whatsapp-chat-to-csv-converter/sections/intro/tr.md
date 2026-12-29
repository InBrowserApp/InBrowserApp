## WhatsApp sohbetini Excel veya Google Sheets için dışa aktarın

Android’de bire bir sohbeti veya grup sohbetini açın, üç noktalı menüye dokunun ve **Diğer → Sohbeti dışa aktar** seçeneğini seçin. iPhone’da sohbetin üst kısmındaki kişi veya grup adına dokunun, ardından **Sohbeti Dışa Aktar** seçeneğine dokunun. Yalnızca mesajları istiyorsanız **Medyasız** seçeneğini seçin ve dosyayı kolayca bulabileceğiniz bir yere kaydedin. Adımlar için [WhatsApp Yardım Merkezi](https://faq.whatsapp.com/1180414079177245/) sayfasına bakın.

Önizlemeyi kontrol edin ve CSV’yi indirin. Excel’de **Veri → Metinden/CSV’den** seçeneğini kullanın, UTF-8 ve ayırıcı olarak virgül seçin. Google Sheets’te CSV’yi dosya olarak içe aktarın. Telefon numaralarını ve baştaki sıfırları korumak için gönderen ve mesaj sütunlarını metin olarak içe aktarın.

## Her satırda neler bulunur?

CSV dört sabit başlık kullanır. Alex’in 14 Mayıs 2026 saat 09:30’daki mesajı şu değerleri oluşturur.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Saatler, dışa aktarılan dosyadaki yerel saate göre gösterilir. Tarih sırası seçeneği yalnızca dosyadaki tarihlerden günün mü yoksa ayın mı önce geldiği anlaşılamadığında görünür. Örneğin `04/05/2026`, 4 Mayıs veya 5 Nisan anlamına gelebilir. Bu durumda CSV’yi indirmeden önce telefonda kullanılan biçimi seçin. İlk birkaç satırı asıl sohbetle karşılaştırın.

Mesaj içindeki satır sonları tek hücrede kalır. Göndereni olmayan sistem bildirimlerinde ilgili hücre boş kalır. Elektronik tablo formülü başlatabilecek metnin başına kesme işareti eklenir. Paylaşmadan önce satırları incelemek için [CSV düzenleyiciyi](../csv-editor/) kullanın veya [sütunları gizleyin](../csv-column-redactor/).

## Hangi dosyaları dönüştürebilirim?

Her seferinde dışa aktarılmış bir sohbet işleyin. ZIP medya içerebilir, ancak dönüştürücü yalnızca sohbet metnini okur. Eklere yapılan atıflar metin olarak kalır. Şifreli yedekleri açamaz veya silinmiş mesajları kurtaramaz. Alışılmadık zaman damgası biçimleri ve yapıştırılmış mesaj başlıkları satırların gruplanmasını etkileyebilir.

Dönüştürme tarayıcınızda yapılır. İndirilen dosya özel mesajlar ve telefon numaraları içerebilir. Sohbette arama yapmak veya bir bölümü yazdırmak için [WhatsApp sohbet görüntüleyiciyi](../whatsapp-chat-viewer/) açın.
