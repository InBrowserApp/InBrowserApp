## Instagram’da sizi geri takip etmeyenleri nasıl görürsünüz?

Instagram’da **Hesaplar Merkezi**'ni açın. **Bilgilerin ve izinlerin** altında **Bilgilerini dışa aktar** seçeneğini seçin, Instagram profiliniz için bir dışa aktarım oluşturun ve cihazınıza aktarma seçeneğini seçin. **Takipçiler ve takip edilenler** seçeneğini, tarih aralığı olarak **Tüm zamanlar**ı ve biçim olarak **JSON**'ı seçin. Daha kısa bir tarih aralığı eski bağlantıları atlayabilir. Menü adları değişebilir.

İndirme hazır olduğunda ZIP dosyasını burada açın. Dosyayı çıkarıp `following.json` ile birlikte `followers_1.json` ve `followers_2.json` gibi tüm ek parçaları da seçebilirsiniz. `connections/followers_and_following` klasörüne bakın. Tek bir hesaba ve dışa aktarıma ait dosyaları kullanın. Son parçanın eksik olduğu otomatik olarak algılanamaz.

## Üç grup ne anlama gelir?

Siz **alex** ve **sam** hesaplarını takip ederken **sam** ve **lee** sizi takip ediyorsa alex sizi geri takip etmiyor, siz lee hesabını geri takip etmiyorsunuz ve sam ile karşılıklı takip ediyorsunuz demektir. Araç kullanıcı adlarını büyük/küçük harf ayrımı yapmadan karşılaştırır ve tekrarları bir kez sayar. Bir grupta arama yapın ve eşleşen adları her satıra bir ad gelecek şekilde kopyalayın.

## Beni kimin takipten çıktığını görebilir miyim?

Tek bir dışa aktarım belirli bir andaki durumu gösterir. Takipçileriniz arasında olmayan biri sizi hiç takip etmemiş olabilir. Değişiklikleri kontrol etmek için tarihli iki listeyi [liste karşılaştırma aracıyla](../list-comparer/) karşılaştırın. Kullanıcı adı değişikliği veya devre dışı bırakılmış bir hesap da farklılığı açıklayabilir.

Karşılaştırma tarayıcınızda yapılır. Araç ZIP içindeki yalnızca ilgili JSON dosyalarını okur. Instagram'a giriş yapmaz, profillerle iletişim kurmaz ve takip ettiklerinizi değiştirmez. İndirilen arşivleri ve kopyalanan listeleri gizli tutun.
