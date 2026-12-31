## Strava aktivite geçmişinizi nasıl indirebilirsiniz?

Strava web sitesinde **Ayarlar → Hesabım** bölümüne gidin. Hesap verilerini indirme bölümünde **Başlayın** seçeneğini seçip arşivinizi isteyin. E-postadaki bağlantıyı izleyin, indirdiğiniz arşivi bir klasöre çıkarın ve ana klasördeki `activities.csv` dosyasını seçin. Tek bir GPX dosyası veya sütun adları değiştirilmiş bir elektronik tablo bu araçta kullanılamaz.

Dosyanız bu tarayıcıda işlenir. Burada oturum açmanız veya hesabınızı bağlamanız gerekmez. Özette aktivite adları, açıklamalar ve rotalar yer almaz. Bir kopyasını paylaşmadan önce sayıları ve aktivite türlerini kontrol edin.

## Yılları ve spor dallarını karşılaştırın

Aktivitelerinizin spor dallarına göre dağılımını görmek için bir yıl, yılları karşılaştırmak için bir spor dalı seçin. Tek bir koşu veya bisiklet sezonunu incelemek için iki filtreyi birlikte kullanın. Yıl bilgisi, saat dilimi ayarlaması yapılmadan dışa aktarılan tarihten alınır. İki satır aynı antrenmanı gösterse bile her satır ayrı sayılır.

Örneğin 5 km koşu ve 20 km bisiklet sürüşü toplam 25 km, yani yaklaşık 15,53 mil eder. Yalnızca koşuyu seçerseniz toplam 5 km olur. Kaydedilmiş tek bir rotayı incelemek için ilgili dosyayı [FIT dosyası görüntüleyicisinde](../fit-viewer/) açın.

## Hangi ölçümler hesaba katılır?

Standart dışa aktarma dosyasında iki mesafe sütunu bulunur. Araç, ekranda görünen yuvarlanmış değer yerine mesafeyi metre cinsinden veren ikinci sütunu kullanır. Hareket süresi, Strava’nın kaydettiği duraklamalar hariç hareket halinde geçen saniyelerin toplamıdır ve `hh:mm:ss` biçiminde gösterilir. İrtifa kazanımı, inişler çıkarılmadan tırmanılan toplam yüksekliği metre cinsinden verir. Birim dönüşümü toplamlar yuvarlanmadan önce yapılır.

Sayısal aktivite kimliği, dört basamaklı yıl veya aktivite türü eksik olan satırlar atlanır. Eksik veya geçersiz ölçümler yalnızca ilgili toplamın dışında tutulur. Yerinde yapılan bir antrenman mesafeye katkıda bulunmadan aktivite sayısına dahil edilebilir. Tek bir koşuda süre ile mesafe arasındaki ilişkiyi görmek için [koşu temposu hesaplayıcıyı](../running-pace-calculator/) kullanın.
