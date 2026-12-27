## Een rapport met vaste breedtes splitsen in kolommen

Een bestand met vaste breedtes bewaart elk veld op een bekende positie. Een naam kan spaties bevatten en een ontbrekende waarde kan een hele kolom met opvulling innemen. Gebruik de veldbreedtes uit de recordindeling om elke regel te splitsen zonder te raden waar waarden eindigen.

Plak de records of open een UTF-8-bestand. Vul breedtes in tekens in, inclusief opvulling. Bij `4,12,*` gebruikt het eerste veld tekens 1 tot en met 4, het tweede 5 tot en met 16 en het laatste alles vanaf positie 17.

## Voorbeeld met een komma in een naam

Na het verwijderen van spaties rond velden ziet de CSV er zo uit.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

De converter zet velden met komma’s tussen aanhalingstekens en verdubbelt dubbele aanhalingstekens binnen velden. Zet trimmen uit om opvulling te behouden. Lege regels worden overgeslagen. Korte rijen behouden beschikbare tekst en ontbrekende velden blijven leeg. Pas bij een te lang record de breedtes aan of voeg vóór export een laatste jokerkolom toe.

## De bestandsindeling controleren

Breedtes tellen Unicode-codepunten. Een breed teken kan twee schermposities innemen en een gecombineerd accent kan een extra codepunt gebruiken. Bytegebaseerde indelingen kunnen andere grenzen opleveren. Gebruik voor oudere codering eerst de [tekstcoderingsconverter](/nl/tools/text-encoding-converter/). Gebruik voor tabgescheiden gegevens de [CSV-scheidingstekenconverter](/nl/tools/csv-delimiter-converter/).

De conversie gebeurt lokaal. Spreadsheetprogramma’s kunnen voorloopnullen verwijderen of formules uitvoeren. Importeer identificaties en niet-vertrouwde velden als tekst. Gebruik de [CSV-editor](/nl/tools/csv-editor/) om de geconverteerde records te bekijken.
