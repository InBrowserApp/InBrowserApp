## Test XPath-uttrykk mot XML

Lim inn XML eller åpne en UTF-8-fil. Skriv inn et XPath-uttrykk, og velg **Evaluer XPath**. Prøv en selektor med nettleserens XPath 1.0-motor før du bruker den i en integrasjon, en test eller et skript. Inndata og resultater blir værende i nettleseren.

## Les og bruk resultatet

XPath kan velge noder eller returnere en tekststreng, et tall eller en boolsk verdi. Elementer som samsvarer, vises som XML. For attributter og tekstnoder vises verdiene. Last inn eksempelet og bruk `//ns:book/@id` for å hente bok-ID-ene, eller `count(//ns:book)` for å telle bøkene. Kopier resultatet hvis du skal bruke det et annet sted.

## Søk i XML med navnerom

Bruk prefiksene som er deklarert på rotelementet i XML-dokumentet, eller legg til dine egne under **Prefikser for navnerom**. Med `b=urn:books` kan du for eksempel bruke spørringen `//b:book`. Når rotelementet deklarerer et standardnavnerom, tildeler testeren et ledig prefiks, som `ns`, og viser det sammen med resultatet. Bruk prefikset i elementnavnene selv om det opprinnelige XML-dokumentet ikke har det.
