## Telegram sohbeti CSV’ye nasıl aktarılır?

Telegram Desktop’ta sohbeti açın, üç nokta menüsünden **Sohbet geçmişini dışa aktar** seçeneğini seçin. Biçim olarak JSON seçin. Yalnızca mesaj metni gerekiyorsa medya seçimini kaldırabilirsiniz. Dışa aktarma bitince `result.json` dosyasını burada açın.

Hesap dışa aktarımınız `chats.list` içinde birden fazla sohbet içeriyorsa birini seçin. Önizleme ve indirme yalnızca o sohbeti içerir. UTF-8 dosyasını [CSV düzenleyicide](/tr/tools/csv-editor/) açın veya [CSV’yi Excel’e dönüştürün](/tr/tools/csv-to-xlsx-converter/).

## Her satır ne içerir?

Bir mesaj düz metin ve biçimlendirilmiş parçalar içerebilir. Örneğin `["Meet at ", {"type":"bold","text":"10"}]` tek hücrede `Meet at 10` olur. CSV satır sonlarını ve bağlantıların görünen metnini korur. Biçimlendirmeyi atar ve bağlantılı dosyaları indirmez.

Her satır sohbet ve mesaj kimliklerini, özgün tarihi, göndereni, mesaj metnini ve varsa yanıt kimliğini veya medya yolunu içerir. Hizmet olayları yapan kişiyi ve işlemi kaydeder. Altyazısız fotoğrafın yolu olabilir ama metni olmayabilir. Tarihler saat dilimi dönüşümü yapılmadan dışa aktarıldığı gibi kalır.

## Bazı kayıtlar neden atlanır?

Mesaj kimliği veya tarihi olmayan ya da türü tanınmayan kayıtlar atlanır. Tablo hesap adres defterini içermez ancak adlar, kimlikler ve dosya yolları kişileri yine de tanımlayabilir. Paylaşmadan önce [hassas sütunları gizleyin](/tr/tools/csv-column-redactor/). Elektronik tablo formülü olarak çalışabilecek değerlerin başına kesme işareti eklenir.
