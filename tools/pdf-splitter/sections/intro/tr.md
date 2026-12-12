## PDF’yi bölümlere ayırın veya seçili sayfaları çıkarın

Bir PDF açın ve yer imleri içeren bir kılavuzu, raporu veya kitabı ayrı bölüm dosyalarına dönüştürmek için **Yer imlerine göre böl** seçeneğini seçin. Yalnızca birkaç sayfayı saklamak için **Sayfa aralıkları** veya sayfa ızgarasını kullanın. Her iki yöntem de tarayıcınızda yerel olarak çalışır.

## PDF yer imlerine göre nasıl bölünür?

1. **Yer imlerine göre böl** seçeneğini seçin. Ana bölümler için 1. düzeyle başlayın. PDF’de iç içe yer imleri varsa 2. düzey hem bölümleri hem de alt bölümlerini içerir.
2. Dosya adlarını ve sayfa aralıklarını kontrol edin. Her dosya, sonraki bölüm başlamadan hemen önce biter. Dosya adlarının başındaki sayılar, başlıklar tekrarlansa bile dosyaları sayfa sırasına göre tutar.
3. Ayrı PDF’leri kaydetmek için **ZIP oluştur**, ardından **ZIP'i indir** seçeneğini seçin.

Örneğin 20 sayfalık bir raporda 3, 8 ve 15. sayfalarda bölüm yer imleri varsa ZIP, 1–2. sayfalardaki ön sayfaları ve 3–7, 8–14 ve 15–20. sayfalardaki üç bölümü içerir. Aynı sayfadaki yer imleri yalnızca bir bölme oluşturur. Sayfanın ortasındaki bir yer imi bölümü o sayfanın başından başlatır.

Sayfalar kopyalanırken her çıktı dosyasının dışındaki sayfalara doğrudan bağlantılar kaldırılır. Basılı bir içindekiler tablosunun PDF yer imleri olmayabilir. Dış bağlantılar ve sayfa hedefi olmayan yer imleri atlanır. Bölüm başlangıçlarını kendiniz belirlemek için [PDF Yer İmi Düzenleyici](../pdf-bookmark-editor/) ile yer imi ekleyin veya aralıkları kendiniz girin.

## Sayfa aralıkları nasıl çalışır

Virgülle ayrılmış sayfa numaraları ve bitiş noktaları dahil aralıklar kullanın.
`1-3,5,8-10` ifadesi 1, 2, 3, 5, 8, 9 ve 10. sayfaları seçer. Bir sayfa ifadede
yalnızca bir kez görünebilir ve `7-4` gibi azalan aralıklar reddedilir; böylece
çıktı sırası net ve öngörülebilir kalır.

Tek bir çıktı PDF'si için seçili sayfalar, aralık ifadesinde gösterilen sırayla
yeni bir belgeye kopyalanır. Birden fazla çıktı PDF'si için "her aralık için
bir dosya" yazılan her bölümü birlikte tutar; "her sayfa için bir dosya" ise
seçili her sayfa için ayrı bir PDF oluşturur.

## Gizlilik notları

PDF tarayıcınızda yerel olarak işlenir ve bu araç tarafından sunucuya yüklenmez.
Oluşturulan indirme bağlantıları, yalnızca geçerli sekmede var olan geçici nesne
URL'leridir. Paylaşmadan önce ortaya çıkan dosyaları gözden geçirin; çünkü
kopyalanan sayfalar özgün belgeden gömülü meta veriler, açıklamalar, form
değerleri veya gizli içerik taşımaya devam edebilir.

## Sınırlamalar

Şifrelenmiş, parola korumalı veya hasarlı PDF'ler tarayıcı tarafındaki PDF
kitaplığında açılmayabilir. Bu araç sayfaları yeni PDF'lere kopyalar, ancak
görsel redaksiyon aracı değildir ve tüm belge meta verilerinin kaldırılacağını
garanti etmez. Hukuki redaksiyon, erişilebilirlik onarımı veya gelişmiş
optimizasyon için bölmeden sonra özel bir PDF düzenleyici kullanın.
