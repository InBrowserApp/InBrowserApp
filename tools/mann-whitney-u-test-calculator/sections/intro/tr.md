## Mann–Whitney U testi ne zaman kullanılır?

Wilcoxon sıra toplamı testi olarak da adlandırılan Mann–Whitney U testi, iki bağımsız örneklemi gözlemlerin sırasına göre karşılaştırır. Örneğin iki müşteri grubunun memnuniyet puanlarını karşılaştırabilirsiniz. Tekrarlanan puanlar dahil her yanıtı bir kez girin. İki grupta da aynı ölçeği kullanın.

Sıfır hipotezi, iki grubun aynı dağılımdan geldiğidir. Test, gruplardan birinin daha yüksek değerlere sahip olma eğilimine duyarlıdır. Farkı medyanlarda kayma olarak yorumlamak için dağılımların şekil ve yayılımlarının benzer olması gerekir. Büyük bir p değeri grupların eşdeğer olduğunu kanıtlamaz.

## U ve etki büyüklüğünü yorumlama

A = `5 7 8 9 10` ve B = `1 2 3 4 6` değerlerini deneyin. Her gruptan bir gözlem içeren 25 çiftin 24'ünde A daha yüksektir. Hesaplayıcı **U(A) = 24**, **U(B) = 1**, yaklaşık **0,01587** çift yönlü p değeri ve **0,92** sıra çift serili korelasyon verir.

Her eşitlik iki gruba da yarım puan kazandırır. Bazı tablolar yalnızca küçük U değerini gösterir. Burada `2 × U(A) / (nA × nB) − 1` ifadesinin işareti etkinin yönünü gösterir. Pozitif değerler A'da daha yüksek puanlara işaret eder. Tek yönlü hipotezi sonuçları incelemeden önce seçin.

## p değerleri nasıl hesaplanır?

Toplamda en fazla 40 gözlem için hesaplayıcı sıraları birleştirir, eşit değerlere ortalama sıra verir ve özgün grup büyüklükleriyle yapılabilecek tüm atamaları sayar. Çift yönlü p değeri, gözlenen değeri içeren küçük kuyruk olasılığının iki katıdır ve 1 ile sınırlıdır. Diğer yazılımlar eşitlikleri farklı ele alabilir.

Daha büyük örneklemlerde eşitlik düzeltmesi ve 0,5 süreklilik düzeltmesi içeren normal yaklaşım kullanılır. Bir grup küçükse veya çok sayıda gözlem aynı sırayı paylaşıyorsa dikkatli olun. Tüm gözlemler eşitse sıralarda değişim yoktur.

Bağımsız ortalamaları karşılaştırmak için [iki örneklem t testine](../two-sample-t-test-calculator/) bakın. Aynı kişilerde tekrarlanan ölçümlerde farklar yaklaşık normal ise [eşleştirilmiş t testini](../paired-t-test-calculator/), farklar simetrik ise Wilcoxon işaretli sıralar testini değerlendirin.
