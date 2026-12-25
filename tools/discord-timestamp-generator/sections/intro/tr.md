## Discord mesajına zaman damgası nasıl eklenir?

Etkinliğin saat dilimini seçin ve o dilimdeki tarih ve saati girin. Bir etiketi kopyalayıp ters tırnak işaretleri olmadan doğrudan mesajınıza yapıştırın. Önizleme cihazınızın saat dilimini kullanır. Discord aynı anı her okuyucunun saat diliminde ve dilinde gösterir; bu nedenle tarih bir gün farklı olabilir.

## Hangi Discord zaman damgası biçimini kullanmalıyım?

Etkinlik duyurusu için tam tarih ve saati bir geri sayımla birleştirin. Örneğin `<t:1767225600:F>` ve `<t:1767225600:R>`, 1 Ocak 2026 saat 00:00 UTC anını gösterir. İlki haftanın gününü, tarihi ve saati gösterir. İkincisi etkinlik yaklaştıkça değişir ve sonrasında geçen süreyi gösterir.

[Discord zaman damgası stilleri](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) büyük ve küçük harfe duyarlıdır. Saat için `t` veya `T`, tarih için `d` veya `D`, ay adı ve saat içeren tarih için `f` veya `F`, sayısal tarih ve saat için `s` veya `S` kullanın. Önizlemedeki ifadeler ve yuvarlama Discord'a yaklaşık olarak karşılık gelir.

## Saat neden yanlış görünüyor?

Discord tam Unix saniyeleri kullanır. Milisaniye yapıştırmak üç basamak ekler. Mevcut bir sayıyı [Unix zaman damgası dönüştürücü](/tr/tools/unix-timestamp-converter/) ile kontrol edin. Saatlerin geri alındığı gün aynı yerel saat iki kez yaşanabilir. Kopyalamadan önce istediğiniz UTC farkını seçin. Birden fazla şehre uygun bir saat bulmak için [toplantı zamanı planlayıcısını](/tr/tools/meeting-time-planner/) kullanın.
