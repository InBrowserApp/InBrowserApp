## Desibel nasıl toplanır?

Masanızda her biri 60 dB üreten iki bağımsız vantilatör birlikte yaklaşık **63,01 dB** verir. Böyle on vantilatör 70 dB verir. Desibel logaritmik ölçek kullanır; bu nedenle ses enerjisinin iki katına çıkması yaklaşık 3 dB ekler. Bu, sesin iki kat yüksek algılandığı anlamına gelmez.

Her kaynağın tek başına düzeyini aynı dinleme noktasında girin. Daha fazla kaynak için satır ekleyin. Hesaplayıcı her düzeyi doğrusal orana dönüştürür, oranları toplar ve yeniden desibele çevirir.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Daha sessiz bir kaynak çok az fark yaratabilir. 70 dB ve 60 dB birleşince yaklaşık 70,41 dB olur; bu, yüksek kaynaktan yalnızca 0,41 dB fazladır.

## Arka plan gürültüsü nasıl çıkarılır?

Ekipman çalışırken toplamı ölçün, ardından kapatıp ölçeri hareket ettirmeden arka planı ölçün. Toplam 65 dB ve arka plan 60 dB ise fark 5 dB’dir; ancak ekipman tek başına yaklaşık **63,35 dB** katkı sağlar.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Toplam arka plandan yüksek olmalıdır. 3 dB altındaki fark tahmini ölçüm hatalarına duyarlı kılar. Oda daha sessizken tekrar deneyin.

## Hangi ölçümleri birleştirebilirim?

Ortak referans, frekans ağırlıklandırması ve ortalama alma süresiyle ölçülmüş bağımsız, eş zamanlı kaynaklar kullanın. Örneğin tüm ölçümleri dB(A) olarak tutun ve sonucu dB(A) olarak yorumlayın. A ve C ağırlıklı ölçümleri karıştırmayın.

Faz kilitli sinyaller birbirini güçlendirebilir veya söndürebilir. Ardışık dönemlerde alınan ölçümler maruziyet hesapları için zaman ortalaması gerektirir. Oda ölçümleri için [yankılanma süresi hesaplayıcısına](/tr/tools/reverberation-time-calculator/) ve [oda modu hesaplayıcısına](/tr/tools/room-mode-calculator/) bakın.
