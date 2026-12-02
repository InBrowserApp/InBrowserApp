## Uppskatta efterklangstiden i ett rum

RT60 är tiden det tar för ljudnivån att sjunka med 60 dB efter att ljudkällan har tystnat. Ange det rektangulära rummets invändiga **Längd**, **Bredd** och **Höjd** i meter eller fot. Ange en absorptionskoefficient för **Golv**, **Tak** och **Väggar**. Uppskattningarna och avklingningskurvorna ändras när du justerar rummet.

## Välj absorptionskoefficienter

Koefficienten 0 motsvarar en helt reflekterande yta och 1 motsvarar fullständig absorption. Hämta värden ur produktdata för samma oktavband, till exempel 500 Hz. Värdet för väggarna gäller alla fyra väggar tillsammans. Om flera material ingår använder du ett medelvärde viktat efter respektive yta. I ett rum på 6 × 4 × 2,7 m med koefficienterna 0,15 för golvet, 0,10 för taket och 0,20 för väggarna är den ekvivalenta absorptionsarean 16,8 m². Efterklangstiden uppskattas till ungefär 0,62 s med Sabine och 0,57 s med Eyring.

## Jämför Sabines och Eyrings uppskattningar

Sabines formel uppskattar RT60 som `0.161 × V / A`. `V` är volymen i kubikmeter och `A` är summan av varje ytarea multiplicerad med dess koefficient. Eyring använder `0.161 × V / [−S × ln(1 − A/S)]`, där `S` är den totala ytarean. Värdena ligger nära varandra vid låg genomsnittlig absorption och skiljer sig mer när absorptionen ökar. Varje avklingningskurva visar den relativa nivån från att ljudkällan tystnar tills nivån når −60 dB.

## Vad rumsmodellen beskriver

Båda formlerna utgår från att ljudet sprids genom hela rummet och att absorptionen fördelas över ytorna. Beräkningen tar hänsyn till ytornas absorption i ett frekvensband och bortser från luftens absorption. I ett verkligt rum kan ljudet klinga av olika snabbt vid olika frekvenser och positioner, särskilt nära en lågfrekvent resonans. Använd uppskattningen för att jämföra akustikåtgärder och kontrollera sedan resultatet genom att mäta i rummet.
