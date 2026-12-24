## Kombiner Excel-filer i én arbeidsbok

Velg eller slipp minst to XLSX-filer. Bruk pilene til å ordne arbeidsbøkene, sjekk listen over nye faner og last ned `merged.xlsx`. Hver arbeidsbok bidrar med sine synlige regneark i opprinnelig rekkefølge. Filene blir i nettleseren.

Hvis januar og februar begge har et ark kalt `Sales`, inneholder den nye arbeidsboken `Sales` og `Sales (2)`. Like navn sammenlignes uten hensyn til store og små bokstaver. Lange navn forkortes ved behov til Excels grense på 31 tegn.

## Hva skjer med formler og skjulte data?

Arbeidsboken beholder celleverdier og tallformater. Formler blir til sist lagrede resultater. Et resultat kan være utdatert eller tomt hvis det aldri ble lagret. Beregn og lagre hver kilde på nytt i Excel før sammenslåing. Diagrammer, kommentarer, hyperkoblinger og visuell formatering fjernes.

Skjulte regneark hoppes over. **Skjulte rader og kolonner i synlige ark tas med.** Lagrede formelresultater kan også avsløre data fra et skjult ark. Kontroller nedlastingen før deling.

## Hvilke arbeidsbøker kan jeg slå sammen?

Bruk vanlige, ukrypterte XLSX-filer. For eldre filer, bruk [XLS-til-XLSX-konverteren](/no/tools/xls-to-xlsx-converter/). Alle arbeidsbøker må bruke samme datosystem. Blanding av 1900- og 1904-systemene kan forskyve datoer med 1 462 dager.

Verktøyet holder ark atskilt. For å stable rader under én overskrift, eksporter arkene som CSV og bruk [slå sammen CSV-filer](/no/tools/merge-csv-files/). For å lagre faner som separate arbeidsbøker, bruk [Excel-arbeidsbokdeleren](/no/tools/excel-workbook-splitter/).
