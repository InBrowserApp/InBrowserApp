## Metinden e-posta adresleri nasıl çıkarılır?

Bir iletinin alıcı satırını, toplantı notlarını veya hesap tablosu hücrelerini yapıştırın. Liste siz yazdıkça güncellenir. İsimler, açılı ayraçlar ve çevresindeki noktalama işaretleri dışarıda bırakılır. Adresleri kopyalayın veya her satırda bir adres içeren düz metin dosyası indirin.

Örneğin `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` üç eşleşme içerir. **Yinelenenleri kaldır** açıkken listede özgün sıralarında iki adres bulunur.

- `Ana@example.org`
- `sam+team@events.example.com`

## Hangi adresler yinelenen sayılır?

Alan adlarında büyük ve küçük harf ayrımı yapılmaz; bu nedenle `Ana@example.org` adresinin ilk yazımı korunur. @ işaretinden önceki bölüm büyük ve küçük harfe duyarlı olabilir. Çıkarıcı `Ana@example.org`, `ana@example.org` ve `Ana+work@example.org` adreslerini ayrı tutar. Noktalar veya artı etiketleri için sağlayıcıya özgü kurallar uygulanmaz. Tüm tekrarları korumak için yinelenenleri kaldırma seçeneğini kapatın.

## Çıkarıcı neleri tanır?

Alt alan adları ve artı etiketleri dahil, nokta içeren alan adına sahip yaygın ASCII e-posta adreslerini arar. Tırnak içindeki yerel bölümler, ASCII olmayan adresler ve `name [at] example.com` gibi gizlenmiş biçimler kapsam dışındadır. Özellikle kaynak kod veya URL içeriyorsa listeyi kullanmadan önce kontrol edin.

Metin tarayıcınızda kalır. Araç bağlantıları açmaz veya posta sunucularıyla iletişim kurmaz. Bir adres bulmak posta kutusunun var olduğunu kanıtlamaz. Tek bir adresin sözdizimini incelemek için [e-posta doğrulayıcıyı](/tr/tools/email-validator/) kullanın.
