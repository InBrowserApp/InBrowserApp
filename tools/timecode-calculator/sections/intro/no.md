## Slik regner du om bilderuter til SMPTE-tidskode

Velg samme bildefrekvens og tellemodus som i redigeringssekvensen. Under **Bilderuter til tidskode** oppgir du antall bilderuter og kopierer tidskoden til en opptakslogg, en undertekstliste eller en markør på tidslinjen. Bruk **Tidskode til bilderuter** for å finne nummeret på bilderuten ved en bestemt tidskode. Du kan lime inn de fire feltene med skilletegn eller skrive alle de åtte sifrene etter hverandre.

Kalkulatoren teller fra bilderute 0 ved starten av tidskodedøgnet. Resultatene dekker én 24-timerssyklus. Hvis tidslinjen starter på `01:00:00:00`, bruker du **Tidskode til bilderuter** for både startpunktet og målpunktet. Trekk fra bilderutenummeret ved startpunktet for å finne avstanden fra starten av sekvensen. Ved 25 bilder/s ligger for eksempel `01:00:10:00` 250 bilderuter etter `01:00:00:00`.

## Drop-frame og non-drop-frame ved 29,97 bilder/s

SMPTE-tidskode angir posisjonen til en bilderute i timer, minutter, sekunder og bilderuter. Non-drop-frame (NDF) bruker alle bildenummer og setter kolon foran bilderutefeltet (`HH:MM:SS:FF`). Ved 29,97 bilder/s teller tidskoden fortsatt 30 bildenummer per tidskodesekund, så den blir gradvis liggende etter den faktiske avspillingstiden.

Drop-frame (DF) holder tidskoden nærmere den faktiske avspillingstiden. Ved 29,97 bilder/s hopper modusen over numrene `;00` og `;01` i starten av hvert minutt, unntatt minutt 00, 10, 20, 30, 40 og 50. Ved 59,94 bilder/s hoppes numrene `;00` til `;03` over ved de samme minuttskiftene. Alle bilderutene i videoen beholdes. Semikolon foran bilderutefeltet (`HH:MM:SS;FF`) markerer drop-frame-tidskode. [Apples veiledning om tidskoder](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) forklarer nummereringsregelen.

## Regneeksempler

| Antall bilderuter | Bildefrekvens og tellemodus | SMPTE-tidskode |
| ----------------: | --------------------------- | -------------- |
|             1 799 | 29,97 bilder/s DF           | `00:00:59;29`  |
|             1 800 | 29,97 bilder/s DF           | `00:01:00;02`  |
|             1 800 | 29,97 bilder/s NDF          | `00:01:00:00`  |
|            17 982 | 29,97 bilder/s DF           | `00:10:00;00`  |
|             1 500 | 25 bilder/s                 | `00:01:00:00`  |

Bruk samme bildefrekvens og tellemodus som i Premiere Pro, Final Cut Pro, DaVinci Resolve eller leveransespesifikasjonen. Ved 23,976 bilder/s bruker tidskoden 24 bildenummer per tidskodesekund. Et tidsstempel for undertekster som `00:01:00.500` angir tiden som har gått, med millisekunder. Kontroller tidsformatet i undertekstredigereren før du limer inn et resultat.
