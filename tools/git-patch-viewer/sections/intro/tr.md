## Git yaması nasıl görüntülenir?

`git diff --no-color` veya `git show --format=` çıktısını yapıştırın. Yerel bir `.patch` veya `.diff` dosyasını okumak için **Dosya aç** seçeneğini de kullanabilirsiniz. **Yamayı görüntüle** seçeneğini kullanıp değişikliklerini görmek istediğiniz dosyayı seçin. **Örneği kullan** seçeneği, yamaların hem metin değişikliklerini hem de metni etkilemeyen dosya değişikliklerini içerebildiğini gösterir. Görüntüleyici yamayı tarayıcınızda okur.

## Birleşik fark çıktısını okuyun

Birleşik fark biçimi birbirine yakın değişiklikleri bloklar hâlinde gruplar. `@@ -4,3 +4,4 @@` gibi bir başlık, değişiklikten önceki ve sonraki başlangıç satırını ve satır sayısını belirtir. `-` ile başlayan satırlar silinmiş, `+` ile başlayan satırlar eklenmiştir. Baştaki boşluk, iki sürümde de bulunan bir bağlam satırını gösterir. Önce ve Sonra sütunları her satırın iki sürümdeki konumunu gösterir. Eksik satır sonu işareti, hemen üstündeki satıra aittir.

## Ad değişikliklerini, izinleri ve ikili dosyaları tanıyın

Git yaması, metin satırları değişmeden de bir dosyanın yeniden adlandırıldığını, kopyalandığını veya modunun değiştiğini kaydedebilir. Örneğin, dosya modunu `100644` değerinden `100755` değerine değiştirmek, normal bir dosyayı çalıştırılabilir hâle getirir. Görüntüleyici ikili dosya değişikliklerini dosya listesinde işaretler. Ayrıca `git format-patch` ile üretilen standart metin eklerini de okur.

## Birleştirme commit’indeki değişiklikleri görüntüleyin

Birleştirmelerin bileşik fark çıktıları aynı blokta önceki satır numaraları için birden çok sütun kullanır. Geçerli birleştirme commit’ini her üst commit ile ayrı ayrı karşılaştıran birleşik yamaları görmek için `git show -m --format= HEAD` komutunu çalıştırın. Görüntüleyici, yamada kayıtlı değişiklikleri gösterir. Bir metnin iki tam sürümünü karşılaştırmak için sitedeki Metin Farkı aracını kullanın. [Git yama biçimi](https://git-scm.com/docs/diff-generate-patch.html)
