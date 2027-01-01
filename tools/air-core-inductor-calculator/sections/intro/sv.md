## Så mäter du en luftspole

Använd en cylindrisk spole utan magnetisk kärna med ett lager jämnt fördelade varv. Mät medeldiametern **D** mellan trådens mittpunkter på motsatta sidor av spolen. Om tråden ligger tätt mot en spolstomme med diametern 24,4 mm och trådens diameter inklusive isolering är 1 mm blir medeldiametern **25,4 mm**. Lindningslängden **ℓ** mäts längs spolens axel utan anslutningstrådarna. Förväxla den inte med trådens totala längd.

Välj samma längdenhet för båda måtten. För en befintlig spole väljer du ”Induktans” och räknar hela varv. När du konstruerar en spole väljer du ”Antal varv” och anger önskad induktans i nH, µH eller mH.

## Wheelers formel för enlagerspolar

Med medelradien `r = D / 2` och lindningslängden `ℓ`, båda i tum, ges den ungefärliga induktansen i mikrohenry av `L = r² × N² / (9r + 10ℓ)`. Kalkylatorn räknar om metriska mått med 25,4 mm per tum.

För en spole med diametern 1 tum, längden 1 tum och 20 varv får du `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`, alltså cirka **6,90 µH**. Om du fördubblar antalet varv vid oförändrad diameter och längd blir den beräknade induktansen fyra gånger så stor.

## Hur många varv behövs för 10 µH?

Om du löser ut N med samma mått får du cirka **24,08 varv**. Vid fast lindningslängd ger 24 varv cirka 9,93 µH och 25 varv cirka 10,78 µH. Justera avståndet mellan varven så att lindningslängden förblir densamma. Ändra måtten och räkna om ifall tråden inte får plats. [AWG-omvandlaren](/sv/tools/awg-wire-size-converter/) visar trådens diameter utan isolering. Lämna extra utrymme för isoleringen.

## När bör du mäta den faktiska induktansen?

Formeln ger bäst uppskattning när lindningslängden är större än 0,4 gånger diametern. Mycket få varv, stort avstånd mellan varven, metall i närheten och strökapacitans kan påverka resultatet. Ferritkärnor, flerskiktslindningar och plana spiraler kräver andra modeller. Vid avstämning bör du mäta den färdiga spolens induktans med ett mätinstrument och använda mätvärdet för att [beräkna LC-resonansfrekvensen](/sv/tools/lc-resonant-frequency-calculator/).
