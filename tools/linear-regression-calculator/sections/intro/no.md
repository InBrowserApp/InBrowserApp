## Tilpass en linje til parvise data

Lim inn to regnearkkolonner i **X- og Y-data**, med X først og Y etterpå. Bruk ett par per linje. Skill verdiene med tabulator, mellomrom eller semikolon. Utelat kolonneoverskriftene. X er forklaringsvariabelen, og Y er responsvariabelen.

Eksempelet bruker parene `(1, 3)`, `(2, 5)`, `(3, 7)` og `(4, 8)`. Minste kvadraters metode gir linjen `ŷ = 1,7x + 1,5`. Stigningstallet `1,7` betyr at den beregnede Y-verdien øker med 1,7 enheter når X øker med én enhet. Linjen skjærer Y-aksen ved `1,5`, den beregnede Y-verdien når `X = 0`.

## Tolk regresjonslinjen og spredningsdiagrammet

Ved ordinær regresjon med minste kvadraters metode velges linjen som minimerer summen av de kvadrerte vertikale residualene. Et residual er en observert Y-verdi minus den beregnede verdien på linjen. Spredningsdiagrammet viser observasjonene og regresjonslinjen innenfor det observerte X-intervallet. Sammenlign punktene med linjen for å vurdere hvor tett de ligger på den.

R² er andelen av den observerte variasjonen i Y som forklares av regresjonslinjen med konstantledd. I eksempelet er R² omtrent `0,98`. Hvis alle Y-verdiene er like, er regresjonslinjen vannrett og R² er udefinert. Hvis alle X-verdiene er like, finnes det ingen entydig regresjonslinje på denne formen.

## Prediker en Y-verdi

Oppgi en **X-verdi** for å beregne den tilsvarende verdien på regresjonslinjen. Med `X = 4` gir eksempelet en predikert Y-verdi på `8,3`. Den observerte verdien er `8`, så residualet er `−0,3`. En prediksjon utenfor det observerte X-intervallet er en ekstrapolasjon og kan være mindre pålitelig.
