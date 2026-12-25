## Uzun bir mesaj karakter sayısına göre nasıl bölünür?

Metninizi yapıştırın ve her parçanın en büyük uzunluğunu girin. Oklarla parçaları tek tek inceleyip kopyalayın. Tümünü kaydetmek için ZIP indirin. Numaralı UTF-8 metin dosyaları orijinal sırayı izler.

Örneğin bir form 500 karakter kabul ediyorsa üst sınırı 500 yapın. Boşluklarda bölme etkinken sonraki kelimeyi bir arada tutmak için bir parça erken bitebilir. Sınırdan uzun kelime bölünür. Her parçayı olabildiğince doldurmak için seçeneği kapatın.

## Karakter olarak ne sayılır?

**Görünür karakterler** grafem kümelerini sayar. Birleştirilmiş aksanlı bir harf veya aile emojisi birden çok Unicode kod noktası içerse de bir sayılabilir. Boşluklar ve satır sonları da sayılır.

**UTF-16 kod birimleri**, birçok web formunun kullandığı uzunluk sınırıyla eşleşir. Örneğin 📝 iki birim kaplar. Bölücü bir karakteri asla ortadan kesmez. Tek bir karakter sınırı aşıyorsa sınırı artırın veya sayma yöntemini değiştirin. Bazı siteler baytları, tokenları veya bağlantıları farklı sayar.

## Metni yeniden birleştirebilir miyim?

Parçalar metin kutusundaki boşlukları ve satır sonlarını korur. Metni geri elde etmek için parçaları ayırıcı eklemeden sırayla birleştirin. [Metin dosyalarını birleştirme aracı](/tr/tools/merge-text-files/) çıkarılan dosyaları birleştirebilir. İşlem tarayıcınızda kalır.
