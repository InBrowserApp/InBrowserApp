## Excel’den köprüler nasıl çıkarılır?

En fazla 32 MiB boyutunda, şifrelenmemiş bir `.xlsx` veya `.xlsm` dosyası seçin. Bir çalışma sayfası seçin ya da hedef, hücre adresi veya bağlantı metniyle arayın. Bir hedefi, tüm eşleşmeleri satır başına bir tane olacak şekilde kopyalayın veya sayfa, hücre, hedef ve metni içeren CSV indirin. Tekrarlanan bağlantılar özgün konumlarını korur.

Örneğin bir ürün kataloğu B7 hücresinde **Kılavuz** gösterirken gerçek hedef `https://example.org/manual.pdf` olabilir. Yalnızca görünen metni dışa aktarmak bu adresi kaybettirir. `#Prices!A1` gibi iç bağlantı aynı çalışma kitabındaki bir hücreyi gösterir.

## Hangi bağlantılar dahil edilir?

Araç hücrelere eklenen bağlantıları ve tırnak içinde hedef içeren `=HYPERLINK("https://example.org","Guide")` gibi doğrudan formülleri okur. Bağlantılı aralık, ilk hücrenin metniyle bir kez görünür. Kaydedilmiş değerler Excel’de görünen biçimlendirmeden farklı olabilir. Göreli yollar göreli kalır.

Diğer hücrelerden hedef oluşturan formüller değerlendirilmez. Bunları [Excel formül çıkarıcıda](../excel-formula-extractor/) inceleyin. Resim ve şekillerdeki bağlantılar hariçtir. Düz metin adresleri için hücreleri [URL çıkarıcıya](../url-extractor/) yapıştırın.

İşlem bu tarayıcıda kalır. Kullanmadan önce hedefleri inceleyin. Hesap tablosunun metni formül olarak yorumlamaması için CSV dosyasında alanın başına veya adres içindeki bir ayırıcıdan sonra tek tırnak eklenebilir. Özgün adresi almak için bağlantı hedefini kopyalayın.
