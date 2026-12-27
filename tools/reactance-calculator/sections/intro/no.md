## Beregn kapasitiv og induktiv reaktans

Velg **Kondensator** eller **Spole**, velg størrelsen du vil finne, og skriv inn de to kjente verdiene. For et sinusformet signal beskriver reaktansen hvordan en komponent motsetter seg vekselstrøm ved å lagre og avgi energi. Størrelsen måles i ohm (Ω).

- **Kondensator** — `X_C = 1 / (2πfC)`. En kondensator på 100 nF har omtrent 1 591,55 Ω reaktans ved 1 kHz og bare 159,15 Ω ved 10 kHz. Bruk [kalkulatoren for kondensatorkoder](../capacitor-code-calculator/) til å lese en merking som 104.
- **Spole** — `X_L = 2πfL`. En spole på 10 mH har omtrent 62,83 Ω reaktans ved 1 kHz. Ved 10 kHz øker den til 628,32 Ω.

Formlene bruker frekvensen `f` i hertz, kapasitansen `C` i farad og induktansen `L` i henry. Kontroller enheten ved hver verdi. Én mikrofarad (µF) er 1 000 nanofarad (nF).

## Finn en komponentverdi eller frekvens

For å få for eksempel 100 Ω kapasitiv reaktans ved 1 kHz, velg **Kapasitans** og skriv inn disse to verdiene. Kapasitansen som trengs er omtrent 1,592 µF. En spole med samme reaktansstørrelse ved denne frekvensen trenger omtrent 15,92 mH.

For å finne frekvensen bruker du `f = 1 / (2πCX_C)` for en kondensator eller `f = X_L / (2πL)` for en spole.

## Hvorfor har impedansen til en kondensator minustegn?

Kalkulatoren bruker positive størrelser. Med den vanlige fasorkonvensjonen har en kondensator impedansen `Z = −jX_C` og en spole `Z = +jX_L`. Den imaginære enheten `j` beskriver faseforskyvningen på en kvart periode. I en seriekrets kan disse motsatte reaktansene oppheve hverandre. Utforsk resonans med [kalkulatoren for RC- og RLC-bodediagram](../rc-rlc-bode-plot/).

Ved likestrøm i stasjonær tilstand virker en ideell kondensator som en åpen krets og en ideell spole som en kortslutning. Bruk en positiv frekvens her. Virkelige komponenter har resistans og parasittiske effekter, særlig nær selvresonans. Kontroller produsentens impedanskurve når du velger en fysisk komponent.
