## İçe aktarmadan önce CSV dosyasını kontrol edin

Bir elektronik tablodan hücreleri yapıştırın veya UTF-8 kodlu bir CSV ya da TSV dosyası açın. Ayırıcıyı doğrulayın ve ilk satır veri içeriyorsa başlık seçeneğini kapatın. Profil, kabul edilen tüm veri satırlarını kapsar; sınır başlıklar dahil 256 KiB, 100 sütun ve 50.000 hücredir. Boş satırlar atlanır. Ayırıcı içeren ancak değer içermeyen satır yine de sayılır.

## Farklı değerler ve bir kez görülen değerler

Bir sütunda `A7`, `B8`, `A7` ve bir boş hücre olduğunu varsayalım. Boş hücre sayısı **4 içinde 1 (%25)** olur. A7 bu toplamda bir kez sayıldığı için **2 farklı değer** vardır. Yalnızca **1 değer bir kez görülür**: B8. En sık görülen beş boş olmayan değeri görmek için sütunu genişletin. Eşit sayıda görülenler ilk görünme sırasına göre sıralanır.

Değerler tam metin olarak karşılaştırılır. `01` ile `1` ve büyük harflerle küçük harfler farklıdır. Boşluklar korunur; yalnızca boşluk içeren bir hücre boş değildir. `NULL` ve `N/A` ifadeleri de metin olarak sayılır.

## Bu sütun anahtar olabilir mi?

[CSV dosyalarını birleştirmeden](/tr/tools/join-csv-files/) önce farklı değer sayısının veri satırı sayısına eşit olup olmadığını kontrol edin. Eşitse her satırın bu sütunda farklı ve boş olmayan bir değeri vardır. Sipariş geçmişinde yinelenen kimlikler geçerli olabilir. [Yinelenenleri kaldırmadan](/tr/tools/csv-duplicate-remover/) önce bunları [CSV düzenleyicide](/tr/tools/csv-editor/) inceleyin.

Örnek değerleri dahil etmeden sayıları paylaşmak için özeti kopyalayın veya indirin. Rapor sütun adlarını içerir; paylaşmadan önce bunlarda hassas bilgi olup olmadığını kontrol edin.
