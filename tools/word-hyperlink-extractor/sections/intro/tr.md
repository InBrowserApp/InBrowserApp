## Word belgesinden köprüler nasıl çıkarılır?

En fazla 32 MiB boyutunda şifrelenmemiş bir `.docx` dosyası seçin. Alan adı, ifade veya belge bölümü arayın. Tek bir hedefi, eşleşen tüm hedefleri satır başına bir tane olarak kopyalayabilir veya eşleşen satırları CSV olarak indirebilirsiniz. Özgün dosya değişmez.

Örneğin bir sözleşmede **Koşulları görüntüle** yazarken gerçek hedef `https://example.org/terms` olabilir. Yayımlamadan önce o siteye yapılan tüm başvuruları incelemek için `example.org` arayın. Her geçtiği yeri bulabilmeniz için tekrar eden bağlantılar ayrı tutulur.

## Word’de bağlantı bulma

Belge bölümü iç dosya adıdır. Ana metin genellikle `word/document.xml` içindedir. `word/header1.xml` gibi bir üst bilgi birkaç sayfada görünse bile bir kez okunur. Paragraf numaraları her bölümde 1’den başlar; boş paragrafları ve tablo hücrelerini içerir. Bunlar basılı sayfa numaralarını değil, saklanan yapıyı gösterir.

## Hangi bağlantılar dahil edilir?

Çıkarıcı ana metin, tablolar, üst ve alt bilgiler, dipnotlar ve son notlardaki standart Word köprülerini okur. `#Appendix` gibi bir hedef aynı belgedeki yer işaretini gösterir. E-posta bağlantıları `mailto:` önekini korur; göreli yollar göreli kalır.

Düz metin URL’ler, alan kodları, doğrudan resimlere veya şekillere eklenmiş bağlantılar ve silinmiş metin hariç tutulur. Görünür web adresleri için metni [URL çıkarıcıya](/tr/tools/url-extractor/) yapıştırın. İnceleme notları için [Word açıklama çıkarıcısını](/tr/tools/word-comment-extractor/) kullanın.

Tarayıcı hedefleri ziyaret etmez veya doğrulamaz. Kullanımdan önce inceleyin. CSV dışa aktarımı, elektronik tablo formüllerinin çalışmasını önlemek için kesme işareti ekleyebilir. Özgün metni korumak için hedefi doğrudan kopyalayın.
