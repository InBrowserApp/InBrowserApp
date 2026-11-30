## Reduser antallet trekanter i et STL- eller OBJ-nett

Åpne eller slipp en `.stl`-fil i ASCII- eller binærformat, eller en `.obj`-fil med polygonflater. Angi **Andel trekanter å beholde**, og velg **Forenkle nettet**. Et mål på 20 % betyr at du vil beholde omtrent en femdel av trekantene. Det kan gjøre det enklere å dele en detaljert skanning eller å åpne en modell med mange polygoner i et slicer- eller redigeringsprogram.

Verktøyet slår sammen kanter innenfor en grense for formavvik og bevarer kantene på åpne flater. Målet er veiledende. Tynne detaljer, skarpe hjørner og åpne kanter kan kreve flere trekanter. Sammenlign antallet trekanter før og etter forenkling for å se hvor mye geometri som ble fjernet.

## Sammenlign formen før nedlasting

Bytt mellom **Opprinnelig** og **Forenklet** for å sammenligne formene fra samme vinkel. Slå på **Trådmodell** for å se hvor det ble færre trekanter. Roter modellen og sjekk detaljer som betyr noe for bruken din, for eksempel små hull, kanter og omrisset av en skannet del.

Lagre resultatet som STL eller OBJ i originalfilens koordinatsystem. OBJ-filen inneholder trekantgeometrien. Materialtilordninger, UV-koordinater og teksturer følger ikke med. Behandlingen skjer på enheten din. For å se etter hull eller andre problemer med topologien kan du åpne [Sjekk volum og topologi i 3D-nett](/tools/mesh-inspector/).
