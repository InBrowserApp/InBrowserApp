## Sabit genişlikli raporu sütunlara ayırma

Sabit genişlikli dosya her alanı bilinen bir konumda saklar. Bir ad boşluk içerebilir ve eksik bir değer bütün sütunu dolduran boşluklardan oluşabilir. Değerlerin nerede bittiğini tahmin etmeden her satırı ayırmak için kayıt düzenindeki alan genişliklerini kullanın.

Kayıtları yapıştırın veya bir UTF-8 dosyası açın. Dolguyu da sayarak genişlikleri karakter cinsinden girin. `4,12,*` ile ilk alan 1–4, ikinci alan 5–16 arasındaki karakterleri alır. Son alan 17. konumdan sonraki her şeyi alır.

## Ad içinde virgül bulunan örnek

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

Alanların çevresindeki boşluklar kırpıldıktan sonra CSV aşağıdaki gibi görünür.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Dönüştürücü virgül içeren alanları tırnak içine alır ve içteki çift tırnakları ikiye katlar. Dolguyu korumak için kırpmayı kapatın. Boş satırlar atlanır. Kısa satırlar mevcut metni korur ve eksik alanları boş bırakır. Kayıt çok uzunsa dışa aktarmadan önce genişlikleri ayarlayın veya sona joker sütun ekleyin.

## Dosya düzenini kontrol etme

Genişlikler Unicode kod noktaları olarak sayılır. Geniş bir karakter ekranda iki konum kaplayabilir ve birleşen bir vurgu ek kod noktası kullanabilir. Bayt tabanlı düzenler farklı sınırlar verebilir. Eski bir kodlama için önce [metin kodlaması dönüştürücüsünü](/tr/tools/text-encoding-converter/) kullanın. Sekmeyle ayrılmış veriler için [CSV ayırıcı dönüştürücüsünü](/tr/tools/csv-delimiter-converter/) kullanın.

Dönüştürme yerel olarak çalışır. Elektronik tablo programları baştaki sıfırları kaldırabilir veya formülleri çalıştırabilir. Tanımlayıcıları ve güvenilmeyen alanları metin olarak içe aktarın. Dönüştürülmüş kayıtları incelemek için [CSV düzenleyicisini](/tr/tools/csv-editor/) kullanın.
