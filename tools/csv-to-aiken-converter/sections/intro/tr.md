## Tablo sorularını Moodle’a içe aktarın

Tek doğru cevaplı çoktan seçmeli sorular için [Aiken formatını](https://docs.moodle.org/en/Aiken_format) kullanın. Excel veya Google Sheets hücrelerini başlıkla birlikte yapıştırın ya da UTF-8 CSV veya TSV dosyası açın. Sorular ve cevap anahtarı bu tarayıcıda kalır.

1. Tam olarak `Question,A,B,C,Answer` başlığını kullanın. İlk ve son etiketi İngilizce bırakın. `A` ile başlayan 2 ila 26 ardışık seçenek sütunu kullanın.
2. Her satıra bir soru yazın. Doğru harfi `Answer` alanına girin. Kullanılmayan seçenekleri cevap anahtarından önce sağda boş bırakın.
3. Önizlemeyi kontrol edip TXT dosyasını indirin. Moodle soru bankasında **İçe Aktar** ve **Aiken formatı** seçin, dosyayı yükleyin ve sınavı kullanmadan önce cevapları kontrol edin.

## Bir satır nasıl soruya dönüşür

Yukarıdaki başlıkla `6 × 7 kaçtır?,42,36,,A` C seçeneğini boş bırakır. Seçenekler daha sonra karıştırılsa bile Moodle cevap harfini dosyadaki sıraya göre okur.

```text
6 × 7 kaçtır?
A) 42
B) 36
ANSWER: A
```

## Yaygın içe aktarma hatalarını düzeltin

- Sütunları virgül, sekme veya noktalı virgülle ayırın. Virgülle ayrılmış dosyalarda virgül içeren soruyu çift tırnağa alın. Kaymış sütunları [CSV Düzenleyici](/tr/tools/csv-editor/) ile inceleyin.
- Soruları ve seçenekleri tek satırda tutun. Moodle `A)` veya `B.` ile başlayan satırı seçenek, `ANSWER:` ifadesini cevap anahtarı olarak okur. Böyle başlayan soruları yeniden yazın.
- Kayıt numaraları başlığı 1 sayar ve boş satırları atlar. Dışa aktarmayı etkinleştirmek için belirtilen kaydı düzeltin. Birden fazla doğru cevap veya geri bildirim için GIFT ya da Moodle XML kullanın.

İki sütunlu çalışma notları için tarayıcıda [Bilgi Kartı Oluşturucu](/tr/tools/flashcard-maker/) ile pratik yapın.
