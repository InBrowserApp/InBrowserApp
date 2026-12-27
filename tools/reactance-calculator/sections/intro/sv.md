## Beräkna kapacitiv och induktiv reaktans

Välj **Kondensator** eller **Spole**, välj den sökta storheten och ange de två kända värdena. För en sinusformad signal beskriver reaktansen hur en komponent motverkar växelström genom att lagra och återge energi. Beloppet mäts i ohm (Ω).

- **Kondensator** — `X_C = 1 / (2πfC)`. En kondensator på 100 nF har cirka 1 591,55 Ω reaktans vid 1 kHz och bara 159,15 Ω vid 10 kHz. Använd [kalkylatorn för kondensatorkoder](../capacitor-code-calculator/) för att läsa en märkning som 104.
- **Spole** — `X_L = 2πfL`. En spole på 10 mH har cirka 62,83 Ω reaktans vid 1 kHz. Vid 10 kHz ökar den till 628,32 Ω.

Formlerna använder frekvensen `f` i hertz, kapacitansen `C` i farad och induktansen `L` i henry. Kontrollera enheten vid varje värde. En mikrofarad (µF) är 1 000 nanofarad (nF).

## Hitta ett komponentvärde eller en frekvens

För att exempelvis få 100 Ω kapacitiv reaktans vid 1 kHz, välj **Kapacitans** och ange dessa två värden. Kapacitansen som behövs är cirka 1,592 µF. En spole med samma reaktansbelopp vid den frekvensen behöver cirka 15,92 mH.

För att hitta frekvensen, använd `f = 1 / (2πCX_C)` för en kondensator eller `f = X_L / (2πL)` för en spole.

## Varför har en kondensators impedans ett minustecken?

Kalkylatorn använder positiva belopp. Enligt den vanliga fasorkonventionen har en kondensator impedansen `Z = −jX_C` och en spole `Z = +jX_L`. Den imaginära enheten `j` beskriver fasförskjutningen på en fjärdedels period. I en seriekrets kan dessa motsatta reaktanser ta ut varandra. Utforska resonans med [kalkylatorn för RC- och RLC-bodediagram](../rc-rlc-bode-plot/).

Vid likström i stationärt tillstånd fungerar en ideal kondensator som en öppen krets och en ideal spole som en kortslutning. Använd en positiv frekvens här. Verkliga komponenter har resistans och parasitiska effekter, särskilt nära självresonans. Kontrollera tillverkarens impedanskurva när du väljer en fysisk komponent.
