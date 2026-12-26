## Telefon numarası nasıl kontrol edilir?

Artı işareti ve ülke koduyla bir numara girin. Ulusal numara için numaranın verildiği ülkeyi veya bölgeyi seçin. Başta yer alan `+`, bu seçimden önceliklidir. Bir e-posta veya belgede birden fazla numara bulmak için [Telefon Numarası Çıkarıcıyı](../phone-number-extractor/) kullanın.

Örneğin Birleşik Krallık'ı seçip `020 7946 0958` girin. Baştaki sıfır burada ulusal arama ön ekidir. Aynı numara uluslararası biçimde `+44 20 7946 0958` olarak görünür. Ulusal numara girerken özgün rakamları koruyun. İtalya dahil bazı ülkelerde baştaki sıfır uluslararası numaranın bir parçası olabilir.

## Hangi biçimi kopyalamalıyım?

- **E.164**, artı işareti ve ülke kodu dahil en fazla 15 rakam kullanır. Örnekte kişi veritabanına `+442079460958` kaydedin. Artı işaretini korumak için metin alanı kullanın.
- **Uluslararası** ve **Ulusal** biçimler görüntüleme için alışılmış boşluk ve noktalama işaretlerini kullanır. Ulusal biçim, okuyucunun bölgeyi bildiğini varsayar.
- **Telefon bağlantısı**, bir web sitesi veya [vCard](../vcard-generator/) için URI sağlar. `tel:+12025550148;ext=23` elde etmek için `+1 202 555 0148 ext. 23` girin. Dahili numara temel numaradan ayrı görünür ve E.164'e dahil edilmez.

## Geçerli sonuç ne anlama gelir?

Yalnızca uzunluğun mümkün olması yeterli değildir. Denetleyici rakamları da kontrol etmek için libphonenumber-js numaralandırma kurallarını kullanır. Yeni kullanıma açılan bir aralık, bu kurallar güncellenene kadar eksik olabilir. Kısa servis kodları ve acil durum numaraları bu kontrolün kapsamı dışındadır.

Numara tarayıcınızda kalır. Arama yapılmaz veya mesaj gönderilmez. Eşleşme, numaranın birine ait olduğunu ya da arama veya kısa mesaj alabileceğini kanıtlamaz.
