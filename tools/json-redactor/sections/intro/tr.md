## JSON alanları nasıl maskelenir?

Bir JSON nesnesi veya dizisi yapıştırın ya da UTF-8 dosyası açın. Alan adlarını ve kaç kez geçtiklerini görmek için **Alanları bul** seçeneğini seçin. `email`, `password` ve `access_token` gibi yaygın adlar önceden seçilidir. Listede arama yapın ve gizlemek istediğiniz diğer alanları işaretleyin. Arama yalnızca listeyi filtreler. Seçimleriniz belgenin tamamına uygulanmaya devam eder.

Kopyalamadan veya indirmeden önce **Maskelenmiş JSON** sonucunu inceleyin. **Özgün metni düzenle** sizi girdiye geri götürür. İşlem tarayıcınızda yerel olarak yapılır.

## İç içe nesnelere ve dizilere ne olur?

`email` seçildiğinde diziler içindekiler dahil tam olarak bu ada sahip her değer değiştirilir. Örneğin `{"user":{"email":"ada@example.com","id":42}}`, `{"user":{"email":"[REDACTED]","id":42}}` olur. `Email` adı ayrı bir seçimdir. Bir ad aynı nesnede iki kez geçerse iki değer de değiştirilir.

Aynı örnekte `user` seçildiğinde `{"user":"[REDACTED]"}` elde edilir. Nesnenin tamamı tek bir dizeyle değiştirildiğinden içindeki seçili alanlar değiştirme sayısına eklenmez. Aynı kural diziler için de geçerlidir. Seçilmeyen değerler, büyük sayısal kimlikler dahil özgün yazımlarını korur.

## JSON paylaşmadan önce neyi kontrol etmeliyim?

Öneriler alan adlarına dayanır. Özel bir bilgi hâlâ bir anahtarda, URL’de, mesajda veya başka JSON içeren bir dizede bulunabilir. Sonucu okuyun ve uygulamanızın kullandığı alanları kontrol edin. Yer tutucu, sayı, nesne veya dizinin türünü dizeye dönüştürür. Maskelenmiş kopyayı örnek olarak kullanın ve özgün türleri gerektiren uygulamalar için orijinali saklayın.
