## Slack uygulaması bildirimi biçimlendirin

Sürüm notundan, sorundan veya rapordan Markdown yapıştırın. mrkdwn metnini bunu kabul eden bir Slack API alanı için kopyalayın veya tek bir Block Kit bölümü için **Bölüm JSON** seçin. Nesneyi yükünüzdeki `blocks` dizisine ekleyin. Dönüştürücü yerel çalışır; mesaj göndermez veya bağlantı açmaz. Slack farklı yerlerde farklı biçimler kullanır; mesaj düzenleyici API söz dizimini olduğu gibi gösterebilir. Uygulamanız [Markdown bloğu](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) kullanıyorsa standart Markdown’ı doğrudan kabul edebilir.

## mrkdwn biçiminde neler değişir?

- `**Ready**` → `*Ready*`. Başlıklar kalın satırlara dönüşür, italik için alt çizgi, üstü çizili metin için her iki yanda tek tilde kullanılır.
- `[Docs](https://example.org/guide)` → `<https://example.org/guide|Docs>`. HTTP, HTTPS ve mailto bağlantıları Slack söz dizimini kullanır. Göreli bağlantıların tıklanabilir olması için mutlak URL gerekir.
- Listelerde madde işareti, sayı veya görev simgesi kullanılır. Tablolar kod bloğunda düz metne dönüşür. Görseller alternatif metinlerini ve bağlantılarını kullanır; ham HTML metin olarak gösterilir.

Dönüştürücü `&`, `<` ve `>` karakterlerini kaçış dizisine dönüştürür; böylece `<@U123>` elle bahsetmeye dönüşmez. Slack her Markdown özelliğini tam karşılamaz. Göndermeden önce iç içe vurguları, düz biçimlendirme karakterlerini ve ters tırnak içeren kodu kontrol edin.

## Bir bölüm ne kadar uzun olabilir?

[Bölüm bloğu](https://docs.slack.dev/reference/block-kit/blocks/section-block/) en fazla 3.000 karakter metin kabul eder. Sayaç, JSON kodlamasından önce kaçış dizileri dahil dönüştürülmüş mrkdwn karakterlerini ölçer. JSON seçeneği otomatik ayrıştırmayı sınırlamak için `verbatim` değerini `true` yapar. Ayrıntılar için [Slack metin biçimlendirmesine](https://docs.slack.dev/messaging/formatting-message-text/) bakın.

Daha uzun mesajlar için Markdown metnini paragraf sınırlarından bölün. Düz metin için [Markdown’dan metne dönüştürücüyü](/tr/tools/markdown-to-text-converter/) kullanın veya kaynağı [Markdown önizleyicide](/tr/tools/markdown-previewer/) inceleyin.
