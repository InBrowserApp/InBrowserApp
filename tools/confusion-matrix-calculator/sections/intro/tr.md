## Karışıklık matrisi nasıl okunur?

Tespit edilecek sınıfı pozitif seçin. Spam filtresinde spam pozitif, normal e-posta negatiftir. Satırlar gerçek sınıfı, sütunlar tahmini gösterir. Tek bir karar eşiğindeki **örnek sayılarını** girin. Gözlenmeyen sonuçlar için 0 kullanın.

Filtre 200 iletiden 90 normal iletiyi doğru iletti (TN) ve 80 spam yakaladı (TP). Ayrıca 10 normal iletiyi yanlış işaretledi (FP) ve 20 spam kaçırdı (FN).

Tahminler satırlardaysa tabloyu transpoze edin. Negatif sınıf önce geldiğinde üst satır `TN, FP` ve alt satır `FN, TP` olur. scikit-learn’den kopyalamadan önce sınıf sırasını kontrol edin.

## Kesinlik, duyarlılık ve F1 skoru

- **Kesinlik** işaretlenen iletilerin ne kadarının spam olduğunu gösterir. `TP / (TP + FP)` ile 90 iletiden 80’i, yani **%88,89** bulunur.
- **Duyarlılık** yakalanan spam oranını gösterir. `TP / (TP + FN)` ile 100 iletiden 80’i, yani **%80** bulunur.
- **F1** kesinlik ve duyarlılık pozitif olduğunda bu ikisinin harmonik ortalamasıdır. `2 × TP / (2 × TP + FP + FN)` formülü **%84,21** verir.

Önemli iletiyi engellemek maliyetliyse kesinliğe, spam kaçırmak daha ciddi bir sorunsa duyarlılığa bakın. Her eşik için ayrı bir matris kullanın.

## Doğruluk ne zaman yanıltır?

Doğruluk, tüm örnekler içinde doğru sınıflandırılanların oranıdır ve `(TP + TN) / total` ile hesaplanır. İletilerin yalnızca %1’i spamsa hepsini iletmek hiç spam yakalamadan %99 doğruluk sağlar.

Özgüllük `TN / (TN + FP)` ve yanlış pozitif oranı `FP / (TN + FP)` ile bulunur. Dengeli doğruluk, özgüllük ve duyarlılığın ortalamasını alarak iki sınıfa eşit ağırlık verir. Taban oranının kesinliğe etkisini [Bayes teoremi hesaplayıcısıyla](../bayes-theorem-calculator/) inceleyin.

Çizgi, paydanın sıfır olduğunu gösterir. Pozitif tahmin yoksa kesinlik tanımsızdır. Bu durumda gerçek pozitif sınıfta örnek varsa duyarlılık ve F1 sıfırdır. Dengeli doğruluk için her gerçek sınıfta en az bir örnek gerekir.
