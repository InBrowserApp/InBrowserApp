## Chrome geçmişi CSV'ye nasıl aktarılır?

Google Takeout'ta Chrome'u seçip geçmişi dahil edin. Arşivi indirip çıkarın, ardından Chrome klasöründeki geçmiş JSON dosyasını seçin. Dosya genellikle `History.json` adındadır. Dönüştürücü `Browser History` dizisini arar, bu nedenle dosya adı değişebilir. ZIP, Chrome profil veritabanı veya Google My Activity dışa aktarımını okuyamaz.

Önizlemeyi kontrol edip CSV'yi indirin. Her ziyaret özgün sırada bir satır alır; tekrar ziyaretler ayrı kalır. Excel veya başka bir tabloda ziyaretleri saymak için `hostname` ile gruplandırın ya da zaman çizelgesi için `visited_utc` ile sıralayın. Ziyaretler sayfada geçirilen süreyi ölçmez.

## Sütunlar ne anlama gelir?

- `visited_utc`, `time_usec` değerini Unix başlangıcından beri geçen mikrosaniyelerden dönüştürür. Örneğin `1704067200123456`, `2024-01-01T00:00:00.123456Z` olur. Excel'de tüm rakamları korumak için iki sütunu da metin olarak içe aktarın.
- `hostname` alt alan adlarını korur. `https://docs.example.org/guide` için değer `docs.example.org` olur. Tanınabilir ana bilgisayarı olmayan adreslerde hücre boş kalır ve bunlar benzersiz ana bilgisayar sayısına katılmaz.
- `title` ve `url` sayfayı belirtir. `page_transition`, Chrome'un ziyareti nasıl kaydettiğini açıklar; örneğin `LINK` veya `TYPED`. Eksik başlık ve geçişler boş kalır.

## Tarama geçmişi özel midir?

İşleme yerel yapılır. Dönüştürücü sayfaları veya simgeleri getirmez ve istemci kimliklerini çıkarır. UTF-8 CSV virgül kullanır ve formüle benzeyebilecek metnin önüne kesme işareti ekler. Paylaşmadan önce tam URL ve başlıkları inceleyin; arama terimleri, özel belge bağlantıları veya hesap bilgileri içerebilirler.

Kaydedilmiş yer imleri için [Yer İmlerinden CSV'ye](/tr/tools/bookmarks-to-csv-converter/) aracını kullanın. Paylaşmadan önce satırları filtrelemek için sonucu [CSV düzenleyicide](/tr/tools/csv-editor/) açın.
