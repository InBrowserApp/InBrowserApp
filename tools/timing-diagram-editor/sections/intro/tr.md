## Dijital zamanlama diyagramı oluşturun

Yeni bir satır açmak için **Sinyal ekle** düğmesini kullanın. Kısa bir ad ve dalga biçimini girin. Her karakter eşit uzunlukta bir zaman aralığını temsil eder. Sinyalleri ayrı satırlara yerleştirerek ne zaman değiştiklerini ortak zaman ekseninde karşılaştırın.

Saat, veri ve el sıkışma sinyallerini bir arada görmek için **Örneği yükle** düğmesini kullanın. Bir adı veya dalga biçimini değiştirip önizlemenin anında güncellenmesini izleyin. Bir satırı kaldırdıktan veya örneği yükledikten sonra önceki sinyal kümesine dönmek için **Geri al** düğmesini kullanın.

## Dalga biçimindeki durumları okuyun ve düzenleyin

- `0` düşük, `1` yüksek mantık seviyesini gösterir.
- `x` bilinmeyen bir durumu gösterir. Diyagramda bu bölüm gölgeli görünür.
- `z` yüksek empedansı gösterir. Diyagramda kesikli çizgiyle gösterilir.
- `.` önceki durumu bir zaman aralığı daha sürdürür. İlk karakter nokta ise başlangıç durumu bilinmez. Okumayı kolaylaştırmak için dalga biçiminin bölümlerini boşlukla ayırabilirsiniz.

Örnekte `DATA` sinyalinin dalga biçimi `x.0.1...z.` şeklindedir. İlk iki aralıkta durum bilinmez. Ardından iki aralık düşük seviyede, dört aralık yüksek seviyede kalır ve son iki aralığı yüksek empedansta geçirir. Bu değişimleri her aralıkta düşük ve yüksek arasında geçiş yapan `CLK` ile karşılaştırın. Bir karakteri değiştirip geçişi kaydırmanın diyagramı nasıl etkilediğini görün.

## Belgeleme için zamanlama diyagramını dışa aktarın

Belge, slayt veya tasarım notunda kullanabileceğiniz bir vektör diyagramı kaydetmek için **SVG indir** düğmesini seçin. Sinyal adlarını ve durum dizilerini WaveDrom'da kullanmak için **WaveJSON indir** düğmesiyle JSON biçiminde kaydedin. Her iki dosya da geçerli ve boş olmayan dalga biçimlerini içerir ve önizlemeyle aynı zaman aralıklarını kullanır.
