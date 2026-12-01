## HTTP önbellek üstbilgilerini analiz edin

Tarayıcınızın geliştirici araçlarındaki Ağ sekmesinden ilgili isteğin yanıt üstbilgilerini kopyalayın. HEAD ve GET isteklerini tutarlı biçimde işleyen bir uç nokta için `curl -I` çıktısını da kullanabilirsiniz. Her satıra bir üstbilgi yapıştırın. HTTP durum satırı isteğe bağlıdır. Metinde art arda birden fazla HTTP yanıtı varsa analizör sonuncusunu kullanır. Metin tarayıcınızda işlenir.

## Tarayıcı ve CDN önbellek sürelerini karşılaştırın

`Cache-Control: public, max-age=300, s-maxage=3600` üstbilgisi, yanıtın tarayıcıda beş dakika boyunca güncel sayılacağını belirtir. CDN veya proxy gibi paylaşılan önbelleklerde `s-maxage` öncelikli olduğu için bu süre bir saattir. İki süre yönergesi de uygulanmıyorsa ve gerekli değerler varsa analizör `Expires` ile `Date` arasındaki farkı kullanır.

Süre, yanıtın oluşturulduğu anda başlar. Bu nedenle yanıt size ulaştığında sürenin bir bölümü geçmiş olabilir. Üst akıştaki önbelleğin bildirdiği yanıt yaşını `Age` üstbilgisinde görebilirsiniz. Üstbilgiler önbellekleme kurallarını açıklar. Yanıtın önbellekten gelip gelmediğini doğrulamak için CDN'in yanıt üstbilgilerine veya günlüklerine bakın. İstek yöntemi, yanıt durumu, yetkilendirme ve CDN yapılandırması da saklama kararını etkileyebilir.

## Saklama ve yeniden doğrulamayı anlayın

`no-store`, önbelleklere yanıtı saklamamalarını bildirir. `private`, saklamayı kullanıcının kendi önbelleğiyle sınırlar. `no-cache`, yanıtı yeniden kullanmadan önce doğrulama gerektirir. Önbellekler bu doğrulamayı `ETag` veya `Last-Modified` değerlerini içeren bir koşullu istekle yapabilir. İçerik değişmediyse sunucu `304 Not Modified` yanıtını verebilir. `private` veya `no-cache` yönergesinde alan adları tırnak içinde belirtilirse bu biçimi destekleyen önbellekler o alanları hariç tutabilir. Analizör, tüm alanlar dahilken yanıt için geçerli olan kuralları gösterir.

`Vary`, önbelleğe yanıtın farklı sürümlerini hangi istek üstbilgilerinin ayırt ettiğini bildirir. Örneğin, `Vary: Accept-Encoding` sürümleri istemcinin kabul ettiği kodlamalara göre ayırır. `Vary: *` varsa saklanan yanıt sonraki bir istekle üstbilgi değerlerine göre eşleştirilemez. Ayrıntılar için [MDN HTTP önbellekleme kılavuzuna](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) ve [RFC 9111'e](https://www.rfc-editor.org/rfc/rfc9111.html) bakın.
