## Listeden veya e-tablodan QR kodları oluşturma

Her satıra bir bağlantı, bilet numarası veya varlık kimliği yapıştırın. Dosyalara ad vermek için Excel veya Google E-Tablolar’da iki sütunu birlikte kopyalayın. İlk sütuna dosya adını, ikinci sütuna kod tarandığında gösterilecek içeriği yazın. Başlık satırını kopyalamayın. İki hücre arasındaki sekme karakteri, dosya adını değerden ayırır.

Örneğin ilk satırda `Desk 7` ve `https://example.org/7` varsa ilk PNG dosyasının adı `001-Desk 7.png` olur. Kodu taradığınızda yalnızca URL’yi görürsünüz. Tek sütun yapıştırırsanız dosyalar `001.png` örneğindeki gibi numaralandırılır. Numaralar, aynı adı taşıyan dosyaları birbirinden ayırır. Araç boş satırları atlar ve dosya adlarında güvenle kullanılamayan karakterleri değiştirir.

## PNG mi SVG mi seçmeliyim?

PNG görselleri 768 × 768 piksel boyutundadır ve belgelerle sunumlar için uygundur. Baskı için kodların boyutunu kenarları bulanıklaşmadan değiştirmek istiyorsanız SVG’yi seçin. Her kodun çevresindeki beyaz boşluğu koruyun. Açıklamalı bir etiket sayfası yazdırmak için [Toplu Barkod ve QR Kod Etiketi Oluşturucu](/tr/tools/bulk-barcode-label-generator/) aracını kullanın.

## Paylaşmadan önce kodları kontrol edin

Oluşturulan QR kodları statiktir. Tarayıcınız bağlantıları açmadan veya yönlendirme oluşturmadan girdiğiniz metni doğrudan kodlar. Koddaki adresi değiştirmek için yeni bir görsel oluşturmanız gerekir. Görsele erişebilen herkes kodun içeriğini okuyabilir.

Bellek kullanımını sınırlamak için tek seferde en fazla 500 satır işlenir. Her değeri sekme kullanmadan tek satıra yazın. M düzeyinde hata düzeltmeyle her kod en fazla 2.331 bayt veri içerebilir. ASCII dışındaki her karakter UTF-8’de birkaç bayt yer kaplayabilir. Daha kısa değerler daha seyrek desenli kodlar oluşturur. Tüm kodları yazdırmadan önce birkaç görseli baskı boyutunda [QR Kod Okuyucu](/tr/tools/qr-code-reader/) ile test edin.
