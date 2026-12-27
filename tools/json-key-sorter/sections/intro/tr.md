## Dosyaları karşılaştırmadan önce JSON anahtarlarını sıralayın

JSON yapıştırın veya UTF-8 kodlu bir dosya açın. Anahtarlar varsayılan olarak artan sırada sıralanır. Her nesnedeki karşılaştırmayı tersine çevirmek için azalan sırayı seçin. Biçimlendirilmiş sonucu kopyalayın veya JSON dosyası indirin. İşlem tarayıcınızda yapılır.

Örneğin `{"z":2,"a":[{"y":1,"b":0},3]}`, girintiler eklenerek `{"a":[{"b":0,"y":1},3],"z":2}` olur. Dizinin içindeki nesne de sıralanır. Dizi sırası anlam taşıyabileceğinden `3` sayısı ikinci konumda kalır.

[Text Diff](../text-diff/) kullanmadan önce bir yapılandırma dosyasının iki sürümüne de aynı sıralamayı uygulayın. Böylece değişen değerleri görmek kolaylaşır. Yalnızca boşlukları değiştirmek için [JSON Formatter](../json-formatter/) kullanın.

## Özellik adları nasıl karşılaştırılır?

Sıralayıcı, çözülmüş adları büyük ve küçük harfe duyarlı olarak UTF-16 kod birimlerine göre karşılaştırır. Artan sırada `"10"`, `"2"` değerinden; `"Z"` ise `"a"` değerinden önce gelir. Sıra tüm arayüz dillerinde aynıdır. Dizgeler kaçış dizilerini, `9007199254740993`, `-0` ve `1.20e+3` gibi sayılar ise özgün yazımlarını korur.

## Girdi neden reddedildi?

Yinelenen adlar, JSON okuyucusunun bir değeri atmasına neden olabilir. Aynı nesnede `"a"` ve `"\u0061"` aynı anahtarı belirtir. Sıralamadan önce yinelemeleri giderin. Dizideki her nesne yine de kendi `"a"` anahtarına sahip olabilir.

Çift tırnaklı, katı JSON kullanın. Yorumlar, sondaki virgüller veya eksik tırnaklar için [JSON Repair](../json-repair/) tarafından önerilen değişiklikleri inceleyin. Sınırlar 1 MiB girdi, kapsayıcılar dahil 50.000 değer, 64 iç içe geçme düzeyi ve 2 MiB biçimlendirilmiş çıktıdır. Girintiler, derin iç içe geçmiş dosyaları çok daha büyük hale getirebilir.
