## Eksporter et bibliotek eller en spilleliste som XML

Velg **Fil → Bibliotek → Eksporter bibliotek** i Musikk på Mac. Vil du eksportere én spilleliste, markerer du den, velger **Fil → Bibliotek → Eksporter spilleliste** og velger XML som format. Du kan også åpne en eldre sikkerhetskopi med navnet iTunes Music Library.xml. En .itl-database fra iTunes eller en .musiclibrary-pakke må først eksporteres som XML.

Velg XML-filen, sjekk sangene i forhåndsvisningen og last ned CSV-filen. Du trenger verken å logge på eller å ha lydfilene. For en spilleliste i M3U- eller M3U8-format kan du bruke [konvertereren fra M3U til CSV](../m3u-to-csv-converter/).

## Hvorfor kan antall rader variere?

Velger du «Alle sanger i XML-filen», får hver oppføring i Tracks én rad i samme rekkefølge som i XML-filen. Velger du en spilleliste, følger radene rekkefølgen på sang-ID-ene i listen. ID-ene 42, 7 og 42 gir for eksempel tre rader selv om det bare er to forskjellige sanger. Referanser til manglende sanger telles og hoppes over. For smarte spillelister brukes oppføringene som er lagret i eksporten, uten at reglene kjøres på nytt.

## Åpne CSV-filen i Excel

Sorter etter antall avspillinger for å finne sanger du ofte hører på, eller etter datoen sangene ble lagt til for å se de nyeste tilskuddene. Et tomt felt betyr at verdien manglet i eksporten. En vurdering på 80 på skalaen 0–100 tilsvarer fire av fem stjerner. Varigheten er oppgitt i millisekunder, så 180000 betyr tre minutter.

Importer CSV-filen som UTF-8 med komma som skilletegn og behandle ID-er som tekst. Celler som ser ut som formler, får en apostrof foran som beskyttelse. Lokale filstier er utelatt, men lyttehistorikken kan inneholde personlige opplysninger. Sjekk filen før du deler den, eller [konverter CSV-filen til en Excel-arbeidsbok](../csv-to-xlsx-converter/).
