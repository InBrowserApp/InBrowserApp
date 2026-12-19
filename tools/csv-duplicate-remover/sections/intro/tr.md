## CSV’den yinelenen satırlar nasıl kaldırılır?

Bir elektronik tablo aralığı yapıştırın veya UTF-8 dosyası açın. Özellikle verilerde ondalık virgül varsa önizlemedeki ayırıcıyı kontrol edin. Sütunlar yanlış görünüyorsa otomatik algılamayı değiştirin. İlk kayıt veri içeriyorsa **İlk satır başlıktır** seçeneğini kapatın. Boş satırlar atlanır ancak tırnak içindeki satır sonları ilgili alana aittir.

**Satırın tamamı** tüm alanları karşılaştırır. Tekrarlanan siparişleri veya kişileri bulmak için **Seçili sütunlar** seçeneğini ve sipariş kimliği ya da e-posta adresini seçin. Sipariş kimliği ve ürün kodu gibi birleşik bir anahtar oluşturmak için birden fazla sütun seçin. Seçili alanlardan biri boşsa ilgisiz kayıtların birleştirilmemesi için o satır ayrı tutulur.

## Hangi kaydı tutmalıyım?

Satırların `A7,Çay,2`, `B8,Kahve,1` ve `A7,Çay,5` olduğunu varsayın. Satırların tamamı karşılaştırıldığında üçü de farklıdır. İlk sütuna göre eşleştirip son kaydı tutunca önce `B8,Kahve,1`, ardından `A7,Çay,5` kalır. Kaldırılanlar görünümünde `A7,Çay,2` bulunur. Son, girdideki son kayıt demektir; güncellemelerde kullanmadan önce sırayı kontrol edin.

Eşleştirme tamdır. Büyük küçük harf, boşluk ve baştaki sıfırlar önemlidir. `007` ve `7` gibi değerler ayrı kalır. Karşılaştırmadan önce tutarsız girdileri düzeltmek için [CSV düzenleyiciyi](/tr/tools/csv-editor/) kullanın.

## İnceleyin ve dışa aktarın

Her grubun ilk on satırını önizlemek için tutulan ve kaldırılan satırlar arasında geçiş yapın. Kopyalama veya indirme, etkin gruptaki tüm satırları kaynak sırasıyla, aynı ayırıcı ve isteğe bağlı başlıkla dışa aktarır. Tırnaklama değişebilir. Formüle benzeyen metin korunur; bu yüzden tanımadığınız dosyaları elektronik tabloya metin olarak aktarın.

İşlem bu tarayıcıda kalır. Sınır, başlık dahil 256 KiB UTF-8 metin, 100 sütun ve 50.000 hücredir. Birden fazla dışa aktarımı birlikte temizlemek için önce [CSV dosyalarını birleştirin](/tr/tools/merge-csv-files/).
