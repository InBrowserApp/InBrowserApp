## İşlem tarihlerine göre XIRR nasıl hesaplanır?

XIRR, farklı tarihlerde yatırdığınız ve çektiğiniz tutarları dikkate alan para ağırlıklı yıllık getiri oranıdır. Temmuz ayında yatırılan para, aynı yılın ocak ayında yatırılan paraya göre daha kısa süre getiri sağlar.

Elektronik tablodan iki sütunu başlık satırı olmadan yapıştırın. İlk sütuna tarihi, ikinci sütuna tutarı yazın. Tüm işlemlerde aynı para birimini kullanın. Alımları ve komisyonları eksi işaretiyle, hesaptan çektiğiniz parayı ve aldığınız dağıtımları pozitif tutarlar olarak girin. Hâlâ elinizde tuttuğunuz varlıkların piyasa değerini değerleme tarihine pozitif bir tutar olarak ekleyin. Hesaptan çıkmadan yeniden yatırılan temettüleri dahil etmeyin.

## Ek yatırım örneği

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Toplam 1.500 birim yatırdınız ve dönem sonunda 1.650 birime ulaştınız. 150 birimlik kazanç, yatırılan tutarın %10’udur. İkinci tutar yalnızca 184 gün yatırımda kaldığı için XIRR yaklaşık **%12,0487** olur. Türkçe Excel veya Google E-Tablolar’da sonucu kontrol etmek için tarihleri A1:A3, tutarları B1:B3 aralığına girin. `=AİÇVERİMORANI(B1:B3;A1:A3)` formülünü kullanın. Bölge ayarlarınızda bağımsız değişken ayırıcısı virgülse noktalı virgül yerine virgül kullanın.

## Tarihler sonucu nasıl etkiler?

XIRR, `amount / (1 + r)^(days / 365)` değerlerinin toplamını sıfıra eşitleyen yıllık `r` oranını bulur. Burada `amount` işaretli tutarı, `days` ilk nakit akışından itibaren geçen gün sayısını gösterir. Artık yıllarda 29 Şubat da sayılır, ancak payda her zaman 365’tir. Kısa süreli yatırımların yıllıklandırılmış getirisi çok yüksek görünebilir.

Satırlar tarihe göre sıralanır. Toplam tutarlar her işlemi ayrı ayrı içerir. Getiri oranı ve geçen gün sayısı hesaplanırken yalnızca net nakit akışı sıfırdan farklı olan günler kullanılır. Bu araçta negatif günlük akışların tümü pozitif akışlardan önce gelmelidir. İşaret birden çok kez değişirse birden fazla çözüm çıkabilir veya hiç çözüm bulunamayabilir.

Eşit aralıklı ödemeler için [İç Verim Oranı Hesaplama](/tools/irr-calculator/) aracını kullanın. Yalnızca başlangıç ve bitiş değerlerini biliyorsanız [Bileşik Yıllık Büyüme Oranı Hesaplayıcı](/tools/cagr-calculator/) aracını deneyin. Tüm hesaplamalar tarayıcınızda yapılır.
