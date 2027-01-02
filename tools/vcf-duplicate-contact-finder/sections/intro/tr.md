## VCF dosyasında yinelenen kişiler nasıl bulunur?

Kişiler uygulamasından rehberinizi vCard dosyası olarak dışa aktarın. Cihazınızda kontrol etmek için yukarıdan UTF-8 kodlamalı `.vcf` dosyasını seçin. Dışa aktardığınız iki dosyayı karşılaştırmak için önce [VCF birleştirme aracını](../vcf-merger/) kullanarak dosyaları birleştirin. Her kopyayı incelemek istiyorsanız bu araçta aynı kartları kaldırma seçeneğini kapatın.

Her grup, en az iki farklı kartta bulunan bir telefon numarasını veya e-posta adresini gösterir. Adları, kurumları ve iletişim bilgilerini karşılaştırın. Örneğin bir kişinin iki kaydında da aynı e-posta adresi bulunabilir, ancak cep telefonu numarası yalnızca birinde kayıtlı olabilir. Eski kartı çıkarmadan önce hâlâ ihtiyacınız olan bir bilgi içermediğinden emin olun.

## Hangi bilgiler eşleşme sayılır?

- E-posta adresleri karşılaştırılırken büyük ve küçük harf ayrımı yapılmaz. Noktalar ve artı işaretiyle eklenen etiketler korunur.
- Telefon numaraları en az yedi rakam içermelidir. Boşluklar, parantezler, noktalar ve kısa çizgiler dikkate alınmaz. Örneğin `+1 (202) 555-0142` ile `+12025550142` eşleşir. Baştaki artı işareti önemlidir. Ülke kodu tahmin edilmez. Dahili numara veya ek arama talimatı içeren numaralar atlanır.
- Diğer e-posta adresleri ve telefon numaraları da kontrol edilir. Yalnızca adların aynı olması eşleşme için yeterli değildir.

Aile üyeleri aynı sabit hattı, iş arkadaşları da aynı gelen kutusunu kullanabilir. Bu durumlarda iki kartı da tutun. Bir kart birden fazla grupta görünebilir. Kart numarası özgün dosyadaki sırayı gösterir ve kartı çıkarma işlemi tüm gruplar için geçerlidir.

## Rehberdeki asıl kayıtlara ne olur?

Başlangıçta tüm kişiler kopyaya dahildir. İndirdiğiniz dosya, eşleşmeyenler dahil tutmayı seçtiğiniz tüm kartları özgün sırasıyla içerir. Fotoğraflar ve özel alanlar ait oldukları kartlarda kalır. Çıkardığınız kartların bilgileri diğer kayıtlarla birleştirilmez. Bir yedek saklayın ve yeni dosyayı içe aktarmadan önce kontrol edin. Asıl kayıtların hâlâ bulunduğu bir rehbere aktarım yaparsanız aynı kişi için yeni kopyalar oluşabilir.

Temel alanları bir elektronik tabloda görmek için [vCard ve CSV dönüştürücüsünü](../vcard-csv-converter/) kullanın.
