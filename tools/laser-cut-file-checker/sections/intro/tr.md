## Lazer kesim çizimini üretime göndermeden önce kontrol edin

Kesmeyi planladığınız vektörel konturları incelemek için bir SVG veya ASCII DXF dosyası açın. Önizleme açık uçları ve yinelenen çizgi parçalarını işaretler, çizimin genişliği ile yüksekliğini gösterir ve toplam kesim uzunluğunu tahmin eder. Kendi çiziminizi kontrol etmeden önce bu işaretleri görmek için örnek bağlantı parçasını deneyin.

## İşaretleri ve kesim uzunluğunu yorumlayın

- **Açık uçlar**, başka bir parçayla birleşmeyen uç noktaları gösterir. Delikler ve yarıklar dâhil olmak üzere kesilecek konturların kapalı olduğunu kontrol edin. Gravür çizgileri bilerek açık bırakılabilir.
- **Yinelenen çizgi parçaları**, yönleri farklı olsa bile uç noktaları aynı olan çizgi parçalarını işaretler. Kesim programı bir kenardan birden fazla kez geçebilir. Kısmen üst üste binen çizgileri düzenleyicinizde ayrıca kontrol etmeniz gerekebilir.
- **Tahmini kesim uzunluğu**, yinelenen parçalar ve açık yollar dâhil tüm çizili vektör parçalarının uzunluklarını toplar. Eğriler yaklaşık olarak ölçülür. Makinenin katettiği mesafe, giriş yolları ve kesim payı telafisi kesim ayarlarınıza bağlıdır.

Metin, raster görüntüler, dolgulu alanlar ve desteklenmeyen diğer nesneler atlanabilir. Kesilecek bir metin varsa onu vektör konturlarına dönüştürün. Rapora yalnız kesimler dâhil olsun istiyorsanız kesim konturlarını gravür veya yardımcı çizgi katmanlarından ayrı dışa aktarın.

## Çizim ölçeğini ve levha ölçülerini doğrulayın

Genişlik ve yükseklik, çizimdeki geometrinin dış sınırlarına göre ölçülür. Bir çerçeve ya da fazladan bir çizgi, ölçülerin hedef parçadan daha büyük çıkmasına neden olabilir. Çizimin yönüne göre kullanılabilir levha ölçülerini biliyorsanız **Levha ölçüleriyle karşılaştır** seçeneğini kullanın.

Denetleyici, varsa DXF dosyasında belirtilen çizim birimini okur. DXF dosyasında birim belirtilmemişse CAD düzenleyicinizde kullandığınız birimi seçin. SVG uzunluk nitelikleri standart SVG birimlerini kullanır. Piksel ölçüleri, inç başına 96 piksel üzerinden hesaplanır. Dosyayı göndermeden önce uzunluğunu bildiğiniz bir kenarı burada gösterilen ölçülerle karşılaştırın.

[SendCutSend dosya hazırlama kılavuzu](https://sendcutsend.com/guidelines/)
