## Bir kondansatörün şarj olması ne kadar sürer?

Direnci ve kapasitansı girip şarj veya deşarjı seçin. Kondansatörün o andaki gerilimini kontrol etmek için geçen süreyi ayarlayın. Devrenin eşiği geçmesine kadar olan süreyi bulmak için hedef gerilim girin. Bu iki okuma birbirinden bağımsızdır.

RC zaman sabiti `τ = R × C` olur. Saniye elde etmek için ohm ve farad kullanın. **10 kΩ ve 100 µF** ile zaman sabiti **1 s** olur. Bileşenlerden birini ikiye katlamak, gerilim değişiminin aynı oranına ulaşma süresini ikiye katlar.

- Sıfırdan sabit beslemeye doğru **şarj**: `V(t) = Vs × (1 − exp(−t/τ))`. 5 V beslemeyle kondansatör 1 s sonunda yaklaşık 3,161 V’a ulaşır ve yaklaşık 1,079 s sonra 3,3 V’u geçer.
- Direnç üzerinden **deşarj**: `V(t) = V₀ × exp(−t/τ)`. 5 V’tan başlayınca 1 s sonra yaklaşık 1,839 V kalır. Bu örnekte iki yönde de yarıya ulaşmak yaklaşık 0,693 s sürer.

## Neden beş zaman sabiti kullanılır?

Bir zaman sabitinden sonra gerilim değişiminin yaklaşık %63,2’si tamamlanır. Beş sabitten sonra yaklaşık %99,33’ü tamamlanır. İdeal eğri son gerilime asimptotik yaklaşır; bu nedenle sıfır ile tam gerilim arasında, uçlar hariç bir hedef seçin.

RC gecikmesi için cihaz veri sayfasındaki giriş anahtarlama eşiğini kullanın. Model, kaçak veya ek yük olmadan sabit direnç ve kapasitans varsayar. Bileşen toleransları ve yük gecikmeyi değiştirebilir. Filtre kesimi ve fazı için [RC ve RLC Bode grafiğine](../rc-rlc-bode-plot/) bakın.
