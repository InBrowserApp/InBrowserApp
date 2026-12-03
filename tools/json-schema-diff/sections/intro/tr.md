## API değişikliğinden önce JSON Schema sürümlerini karşılaştırın

Zorunlu hâle gelen özellikleri, değişen türleri ve eklenen ya da kaldırılan enum değerlerini bulmak için iki JSON Schema sürümünü inceleyin. Şemaları yapıştırın veya yerel JSON dosyalarını açın. Karşılaştırma tarayıcınızda yapılır.

## Şemanın nerede değiştiğini görün

Yayımlanmış sürümü **Önce**, önerilen sürümü **Sonra** alanına ekleyip **Şemaları karşılaştır** düğmesine basın. **Örneği yükle** seçeneği, `name` özelliğinin zorunlu hâle geldiği, `id` türünün `integer` yerine `string` olduğu ve `status` enum’una `archived` değerinin eklendiği bir API yanıtı şeması gösterir.

Sonuçlarda değişen her anahtar kelimenin JSON Pointer yolu gösterilir. Örneğin `/properties/id/type`, `id` özelliğinin `type` tanımına işaret eder. Zorunlu özellikleri, türleri veya enum değerlerini gruplarına göre inceleyin ya da JSON Pointer yolunun bir bölümüyle sonuçları filtreleyin. Zorunlu özellik, tür veya enum değeri listelerinde yalnızca sıranın değişmesi karşılaştırma sonucunu etkilemez.

## Değişikliğin API’nize etkisini değerlendirin

Araç, tanımlanan özellikleri, `$defs` ve `definitions` içindeki adlandırılmış tanımları ve dizi öğesi şemalarını karşılaştırır. Doğrudan `$ref` değişikliklerini de gösterir. Atıfta bulunulan ayrı bir dosyanın içeriğini incelemek için o dosyanın sürümlerini doğrudan karşılaştırın.

Bir özellik zorunlu hâle geldiyse o özelliği içermeyen veri gövdelerini kontrol edin. Bir enum değeri kaldırıldıysa bu değeri hâlâ gönderen örnekleri ve istemcileri inceleyin. Rapor, görüntülenen anahtar kelimeleri kapsar. Şemanın doğrulama kurallarıyla birlikte nasıl çalıştığını anlamak için temsili verileri bir JSON Schema doğrulayıcıyla sınayın.
