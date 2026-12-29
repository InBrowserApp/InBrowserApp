## Tarayıcı geçmişi CSV’ye nasıl aktarılır?

Kendi masaüstü tarayıcı profilinizin bir kopyasını kullanın. Önce profil klasörünü bulun, ardından veritabanını kopyalamadan önce o tarayıcıyı tamamen kapatın. Aksi halde son ziyaretler ayrı bir ön yazma günlüğünde kalabilir. Bu aracı yeniden açıp kopyayı seçin.

- **Chrome veya Edge** — Profil yolunu `chrome://version` veya `edge://version` içinde bulun. Bu klasördeki uzantısız `History` dosyasını kopyalayın.
- **Firefox** — `about:support` sayfasını açıp profil klasörünü bulun. `places.sqlite` dosyasını kopyalayın. Yer imleri değil, yalnızca ziyaretler dışa aktarılır.

Google Takeout JSON dosyası için [Chrome geçmişinden CSV’ye](../chrome-history-to-csv-converter/) aracını kullanın. HTML yer imi dışa aktarımı için [yer imlerinden CSV’ye](../bookmarks-to-csv-converter/) aracını kullanın.

## Her satır neyi gösterir?

Kaydedilen her ziyaret en yenisi önce olmak üzere bir satır alır. Aynı sayfaya iki ziyaret iki satır oluşturur. Başlık sayfa kaydından gelir ve ziyaretten sonra değişmiş olabilir. Ziyaret, sayfanın ne zaman açıldığını gösterir, üzerinde ne kadar zaman geçirdiğinizi göstermez.

Dönüştürücü Chromium ve Firefox’un kullandığı farklı başlangıç tarihlerini hesaba katar. Örneğin `visited_utc` alanı `2024-01-01T00:00:00.123456Z` gösterebilir. Altı ondalık basamağın tümünü korumak için bu sütunu Excel’e metin olarak aktarın. Ana bilgisayar başına ziyaretleri saymak için `hostname` alanına göre gruplayın.

## CSV’yi paylaşmadan önce

Veritabanı bu tarayıcıda kalır. CSV, arama terimleri, özel bağlantılar veya hesap bilgileri içerebilen tam adresleri içerir. Paylaşmadan önce `url` ve `title` sütunlarını [CSV düzenleyicide](../csv-editor/) inceleyin. Elektronik tablo formülü olarak yorumlanabilecek metnin başına kesme işareti eklenir.
