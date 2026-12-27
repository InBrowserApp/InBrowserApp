## Matcha muskänsligheten mellan spel

Välj spelet du spelar nu och ange känsligheten och musens DPI. Lämna nytt DPI tomt för att behålla samma musinställning. Resultaten visar känsligheten för varje spel vid valt DPI. Kopierade värden använder decimalpunkt även om webbläsaren visar decimalkomma.

Vid 800 DPI motsvarar till exempel känsligheten `0.33` i VALORANT `1.05` i Counter-Strike 2 (CS2) och `3.5` i Overwatch 2. I alla tre krävs ungefär 49,48 cm musrörelse för ett helt varv. Vid 1600 DPI halveras CS2-värdet till `0.525`.

## Så mäter du cm/360°

Sikta utan zoom på ett fast riktmärke i ett övningsområde. Markera musens position, flytta musen horisontellt tills du efter ett helt varv siktar på samma punkt igen och mät sträckan i centimeter. Välj alternativet för uppmätt sträcka och ange sträckan och det DPI du tänker använda. Det fungerar även om startspelet saknas i listan.

## Varför samma eDPI kan kännas olika

Yaw är den horisontella vinkeln i grader per musenhet vid känslighet 1. Standardvärdena här är `0.07` för VALORANT, `0.0066` för Overwatch 2 och `0.022` för CS2, Apex Legends och Team Fortress 2 (TF2). En tum är 2,54 cm, så formeln är `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. [eDPI-kalkylatorn](../edpi-calculator/) jämför inställningar inom ett spel där yaw är oförändrat.

Uppskattningarna förutsätter linjär inmatning och standardvärdet för horisontell skala. Musacceleration, anpassat yaw och siktning genom vapnets sikte kan ändra resultatet. Ett annat [synfält](../gaming-fov-calculator/) ändrar hur snabbt scenen verkar röra sig. Om spelet avrundar eller begränsar inställningen, använd närmaste tillgängliga värde och kontrollera ett helt varv i spelet.
