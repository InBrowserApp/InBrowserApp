## Bir SMS’e kaç karakter sığar?

Kodlamayı ve tahmini SMS bölüm sayısını görmek için taslağı yapıştırın. Telefon birden fazla bölümü tek mesaj olarak gösterebilir; sağlayıcınız her bölüm için ücret alabilir.

| Kodlama          | Tek SMS | Uzun SMS’in her bölümü |
| ---------------- | ------: | ---------------------: |
| GSM-7            |     160 |                    153 |
| Unicode (UTF-16) |      70 |                     67 |

Sınırlar kodlanmış birimlerdir. Telefonun parçaları birleştirmesi için uzun mesajın her bölümünde başlık gerekir. Örneğin 161 düz İngilizce harf iki bölüm kaplar ve ikincide 145 birim bırakır.

## Emoji veya kıvrık tırnak sayıyı neden değiştirir?

Çoğu İngilizce harf, rakam ve boşluk bir GSM-7 birimi kullanır. `€`, `^`, `{` ve `}` gibi genişletme karakterleri iki birim kullanır. 159 adet `A` harfinden sonra `€` içeren mesaj iki bölüm gerektirir.

GSM-7 dışındaki tek bir karakter tüm taslağı Unicode’a geçirir. Örneğin 80 karakterlik İngilizce mesajda düz kesme işaretini `’` ile değiştirmek bir bölümü ikiye çıkarabilir. `你好` içindeki her Çince karakter bir UTF-16 birimi kullanır. 🙂 emojisi iki birim kullanır; birleşik emoji daha fazla kullanabilir.

İlk geçişini bulmak için listedeki karakteri seçin. Sayaç en fazla altı farklı örnek gösterir. Gizli boşluklar için [Unicode Görünmez Karakter Denetleyici](/tr/tools/unicode-invisible-character-checker/) kullanın.

## Tahmin neleri içerir?

Sayaç iki birimlik karakterleri birlikte tutar ve düzenleyicideki her satır sonunu bir kez sayar. Varsayılan GSM alfabesini kullanır, Unicode’u UTF-16 birimleriyle sayar ve bölerken kod noktalarını bütün tutar. Sağlayıcılar birleşik emojileri farklı işleyebilir, noktalama işaretlerini değiştirebilir, abonelikten çıkma metni ekleyebilir veya farklı başlıklar kullanabilir. Toplu gönderimden önce son mesajı sağlayıcınızla kontrol edin.
