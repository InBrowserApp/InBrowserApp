## Forhåndsvis ZPL-fraktetiketter før utskrift

ZPL (Zebra Programming Language) beskriver hvilken tekst, grafikk og hvilke strekkoder en termisk skriver skal skrive ut. Åpne en `.zpl`- eller `.txt`-fil fra frakt- eller lagersystemet ditt, eller lim inn koden direkte. Velg **Last inn eksempel** for å prøve en fraktetikett på 4 × 6 tommer. Nettleseren behandler filene og etikettene på enheten din.

## Tilpass etikettstørrelse og skriveroppløsning

Skriv inn bredden og høyden på etikettene på rullen i tommer eller millimeter, velg skriveroppløsningen og trykk **Forhåndsvis etiketter**. En etikett på 4 × 6 tommer ved 203 DPI er for eksempel 812 × 1 218 skriverpunkter. ZPL angir posisjoner i skriverpunkter, så den samme koden kan dekke et annet areal ved 300 DPI.

Sjekk at strekkodene og teksten får plass innenfor det hvite etikettområdet. Hvis innholdet går helt ut til kanten, sjekk valgt etikettstørrelse og skriveroppløsning. Se deretter på kommandoer som `^FO` (feltets startpunkt), `^PW` (utskriftsbredde) og `^LL` (etikettlengde). Etiketter med skrifttyper, grafikk eller maler som bare er lagret på skriveren, kan se annerledes ut i forhåndsvisningen.

## Konverter ZPL til PDF i etikettens størrelse

Velg **Last ned PDF** etter at du har sjekket forhåndsvisningen. PDF-filen får én side per etikett, med de fysiske målene du oppga. Hvis du skriver ut PDF-filen, velg **Faktisk størrelse** eller **100 %** i utskriftsdialogen for å beholde målene. Hvis filen inneholder flere etiketter, kan du bla gjennom dem i forhåndsvisningen før du laster ned.
