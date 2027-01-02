## Amazon’da ne kadar harcadım?

Amazon mağazasındaki sipariş geçmişinizden yıllara göre brüt sipariş tutarını görebilirsiniz. Sipariş verdiğiniz ayları karşılaştırmak için bir yıl seçin. Her para birimini ayrı incelemek için para birimini değiştirin. Özette seçili dönemdeki farklı siparişlerin sayısı ve en yüksek sipariş tutarı yer alır. Özeti sipariş numaraları, ürün adları veya adresler olmadan kopyalayabilirsiniz.

Amazon hesabınızın gizlilik bölümünden verilerinizin bir kopyasını isteyin ve sipariş geçmişini de ekleyin. Arşiv hazır olduğunda dosyaları çıkarın ve `Retail.OrderHistory.1.csv` veya `Order History.csv` dosyasını seçin. Mağaza siparişlerine ait dosyaları tek tek açın. Tarayıcı dosyayı cihazınızda okur ve Amazon şifrenizi istemez.

## Sipariş sayısı neden satır sayısından farklı olabilir?

Bir siparişte birden fazla ürün olabilir. Örneğin `Order ID` değeri aynı olan 12,50 ve 7,50 USD tutarındaki iki satır, 20,00 USD tutarında tek bir sipariş sayılır. Bir de 5,00 USD tutarında sipariş eklenirse **iki siparişin toplamı 25,00 USD** olur. En yüksek sipariş tutarı 20,00 USD olur.

Araç her satırdaki `Total Owed` veya `Total Amount` değerini `Quantity` ile çarpmadan toplama bir kez ekler. Yinelenen satırlar da toplama dahil edilir. Bu yüzden aynı kayıtları içeren kopyaları eklemeden özgün dosyayı kullanın. Tarih olarak saat dilimi dönüşümü yapılmadan `Order Date` alanında yazan takvim günü alınır.

## Hangi satırlar hesaba katılır?

İngilizce sütun başlıkları olan, virgülle ayrılmış bir UTF-8 dosyası kullanın. Her satırda sipariş numarası, `YYYY-MM-DD` ile başlayan bir tarih, `Currency` alanında üç harfli bir para birimi kodu ve negatif olmayan bir satır toplamı bulunmalıdır. CSV dosyasındaki tutarlarda ondalık ayırıcı olarak nokta kullanın. Noktadan sonra en fazla dört basamak yazın ve binlik ayırıcı kullanmayın. Rapor, dosyanın tamamında atlanan satırları sayar.

`Canceled` veya `Cancelled` ifadesi `Order Status` ya da `Shipment Status` alanında yer alıyorsa satır hariç tutulur. Satır geçerliyse açık siparişler dahil diğer durumlar hesaba katılır. Durum sütunları eksikse veya çevrilmişse iptal edilen siparişler toplamda kalabilir. Araç ayrı kaydedilen iadeleri, dijital satın alma dosyalarını ve banka işlemlerini siparişlerle eşleştirmez. Sonuç, kartınızdan çekilen net tutardan farklı olabilir.

Satırları [CSV düzenleyicide](../csv-editor/) tek tek inceleyebilir veya [pivot tablo oluşturucuyla](../pivot-table-generator/) diğer sütunlara göre gruplandırabilirsiniz.
