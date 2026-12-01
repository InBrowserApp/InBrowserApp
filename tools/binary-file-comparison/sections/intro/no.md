## Slik sammenligner du to binærfiler

Velg de to filene og klikk på **Sammenlign filer**. Dette fungerer med arkiver, fastvareavbildninger, eksporterte data og andre filer. Verktøyet leser tilsvarende byteposisjoner i blokker og teller alle forskjeller. Begge filene leses i nettleseren og blir på enheten din.

## Les posisjoner og heksadesimale byte

Posisjonen telles fra null ved starten av hver fil. For eksempel er `0x00000010` posisjon 16, den syttende byten. Hvis samme posisjon har `7F` i første fil og `80` i den andre, er det én ulik byteposisjon. Tabellen viser opptil de første 64 forskjellene i rekkefølge, og totalen omfatter alle ulike posisjoner.

## Sammenlign filer med ulik lengde

Når en fil er kortere, viser tabellen **Slutten av filen** ved posisjoner den ikke når. Hvis en fil på 100 byte er identisk med de første 100 bytene i en fil på 104 byte, er første forskjell ved posisjon 100 og totalen er fire forskjeller. Sammenligningen bruker samme posisjoner, så én innsatt byte kan forskyve resten av en fil og gi mange senere forskjeller.
