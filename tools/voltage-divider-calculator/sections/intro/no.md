## Slik beregner du en spenningsdeler

Velg den ukjente verdien. Oppgi inngangsspenningen og begge motstandene, eller ønsket utgangsspenning og én motstand. R1 kobler forsyningen til utgangen og R2 kobler utgangen til jord. Velg Ω, kΩ eller MΩ. Uten last går samme strøm gjennom begge motstandene, og utgangen er spenningen over R2.

`Vout = Vin × R2 / (R1 + R2)`

Med 5 V og to motstander på 10 kΩ blir resultatet **2,5 V**. For å få 2 V fra 5 V med R1 = 15 kΩ, velg R2: det trengs **10 kΩ**.

## Hvorfor spenningen faller med last

En resistiv last RL mellom utgang og jord ligger parallelt med R2. Erstatt R2 med `R2 × RL / (R2 + RL)`. Med de to motstandene på 10 kΩ reduserer en last på 10 kΩ den nedre grenen til 5 kΩ. Utgangen faller til omtrent **1,667 V** og inngangsstrømmen er omtrent 0,333 mA. Ved beregning av R2 er nødvendig motstand i den nedre grenen `R1 × Vout / (Vin − Vout)`. Den må være mindre enn RL, ellers kan ingen endelig positiv R2 nå målet.

## Velge praktiske motstander

Modellen forutsetter en ideell likespenningskilde og faste motstander. Bruk en deler til signaler eller referanser; varierende strøm kan endre spenningen betydelig. Kontroller toleranser og inngangsgrenser. Bruk [Ohms lov](/tools/ohms-law-calculator/) for effekttap eller [DC Circuit Lab](/tools/dc-circuit-lab/) for spenningsfallene.
