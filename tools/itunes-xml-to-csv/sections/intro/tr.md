## Arşivi veya çalma listesini XML olarak dışa aktarma

Mac’te Müzik uygulamasında **Dosya → Arşiv → Arşivi Dışa Aktar** yolunu izleyin. Tek bir liste için önce listeyi seçin, ardından **Dosya → Arşiv → Listeyi Dışa Aktar** yolunu izleyip biçim olarak XML’i seçin. Eski bir iTunes Music Library.xml yedeğini de açabilirsiniz. Elinizde bir iTunes .itl veri tabanı veya .musiclibrary paketi varsa önce XML olarak dışa aktarın.

XML dosyasını seçin, önizlemede parçaları kontrol edin ve CSV dosyasını indirin. Oturum açmanız veya ses dosyalarına sahip olmanız gerekmez. M3U veya M3U8 listeleri için [M3U’dan CSV’ye dönüştürücüyü](../m3u-to-csv-converter/) kullanın.

## Satır sayısı neden değişebilir?

Tüm parçaları seçtiğinizde Tracks sözlüğündeki her kayıt için XML’deki sırayla bir satır oluşturulur. Bir çalma listesi seçtiğinizde satırlar listedeki parça kimliklerine göre sıralanır. Örneğin 42, 7 ve 42 kimlikleri yalnızca iki farklı parçaya ait olsa da üç satır oluşturur. Eksik parçalara yapılan başvurular sayılır ve atlanır. Akıllı listelerde dışa aktarılan dosyaya kaydedilmiş öğeler kullanılır. Kurallar yeniden uygulanmaz.

## CSV dosyasını Excel’de okuma

En sık dinlediğiniz parçaları bulmak için çalma sayısına, arşive son eklenenleri görmek için eklenme tarihine göre sıralayın. Boş alanlar, ilgili değerin dışa aktarılmadığını gösterir. 0–100 ölçeğinde verilen 80 puan, beş üzerinden dört yıldıza karşılık gelir. Süre milisaniye cinsindendir, dolayısıyla 180000 üç dakika demektir.

CSV dosyasını UTF-8 kodlamasıyla içe aktarın, ayırıcı olarak virgülü seçin ve kimlikleri metin olarak alın. Formüle benzeyen hücrelerin başına koruma amacıyla tek tırnak eklenir. Yerel dosya yolları dahil edilmese de dinleme geçmişiniz kişisel bilgiler içerebilir. Paylaşmadan önce dosyayı gözden geçirin veya [CSV’yi Excel çalışma kitabına dönüştürün](../csv-to-xlsx-converter/).
