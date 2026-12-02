## Zamanla senkronu bozulan altyazılar nasıl düzeltilir?

1. Bir SRT dosyası veya bağımsız bir WebVTT dosyası seçin. Araç, dosyanın başından ve sonundan iki altyazı zamanını otomatik olarak doldurur. Tanıdığınız iki altyazıyı kullanmak için başlangıç zamanlarını değiştirebilirsiniz.
2. Her senkronizasyon noktası için videoda aynı satırı bulun ve ne zaman başlaması gerektiğini **Videodaki doğru zaman** alanına girin. Videonun aynı kurgusundan aralarında uzun süre olan iki an seçin.
3. Önizlemede önceki ve sonraki zamanları karşılaştırın, ardından düzeltilen altyazıyı özgün biçiminde indirin. Dosyanız cihazınızda kalır.

## Artan zaman farkını düzeltme örneği

00:00:10.000 zamanındaki altyazının videoda 00:00:11.000, 00:01:50.000 zamanındaki altyazının da 00:01:53.000 anında görünmesi gerektiğini varsayalım. Bu iki zaman çiftini girin. 00:01:00.000 zamanındaki bir altyazı 00:01:02.000 anına kayar. Aynı düzeltme başlangıç ve bitiş zamanlarına uygulanır. Fark tüm satırlarda sabitse iki senkronizasyon noktasında da altyazı ve video zamanları arasında aynı farkı bırakın.

## Düzeltilen dosyada neler korunur?

Çıktı, özgün altyazı metnini korur. WebVTT'de altyazı bölümü ayarları, stiller ve bölgeler korunur. Metin içindeki zaman damgaları da ilgili altyazı bölümüyle birlikte ayarlanır. 00:00'dan önceye denk gelen kısımlar kesilir. İki noktayla senkronizasyon, videonun aynı kurgusunda zaman farkı düzenli olarak değiştiğinde işe yarar. Önce farklı biçim veya kodlamadaki bir altyazı dosyasını açmanız gerekiyorsa **Altyazı Dönüştürücü** aracını kullanın. Araç, UTF-8 ve BOM işaretli UTF-16 dosyalarını okur ve sonucu UTF-8 olarak kaydeder.
