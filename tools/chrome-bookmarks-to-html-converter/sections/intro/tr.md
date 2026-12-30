## Tarayıcı yedeğini içe aktarılabilir bir dosyaya dönüştürme

Eski Chrome veya Edge profilinizin bir kopyası varsa profili açmadan yer imlerini taşıyabilirsiniz. `Bookmarks` veya `Bookmarks.bak` dosyalarından birini seçin, önizlemeyi kontrol edin ve `bookmarks.html` dosyasını indirin. Dönüştürme işlemi cihazınızda yapılır.

### Hangi dosyayı seçmeliyim?

- Bir kopya üzerinde çalışın. `Default` veya `Profile 1` gibi bir Chromium profil klasöründe uzantısız `Bookmarks` dosyasını bulun. Tarayıcı çalışıyorsa profil yolunu `chrome://version` veya `edge://version` sayfasında görebilirsiniz.
- Varsa `Bookmarks.bak` dosyasında daha eski bir sürüm bulunabilir. İki dosyayı ayrı ayrı açıp karşılaştırın. Yalnızca seçilen dosyada hâlâ bulunan bağlantılar kurtarılabilir.
- HTML olarak dışa aktarılan dosyayı doğrudan içe aktarabilirsiniz. URL listesi veya e-tablo için [yer imleri HTML oluşturucuyu](../bookmarks-html-generator/) kullanın.

### HTML dosyasını içe aktarma

Hedef tarayıcıda yer imleri veya sık kullanılanlar yöneticisini açın. HTML dosyasından içe aktarma seçeneğini seçip indirdiğiniz dosyayı gösterin. İki kez içe aktarmak yinelenen kayıtlar oluşturabilir.

Klasör yapısı ve bağlantı sırası korunur. İki klasörde bulunan aynı bağlantı iki yerde de kalır. Yalnızca HTTP ve HTTPS bağlantıları alınır. Hatalı öğeler, tarayıcı komutları, yerel dosyalar ve kullanıcı adı ya da parola içeren bağlantılar atlanır. Başlıklar ve URL’ler özel bilgiler içerebileceğinden dosyayı güvenle saklayın. E-tabloda incelemek için [yer imlerini CSV’ye dönüştürün](../bookmarks-to-csv-converter/).
