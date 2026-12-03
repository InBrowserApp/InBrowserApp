## Se hva som har endret seg i nettstedskartet

Sammenlign XML-nettstedskart før og etter et redesign, en CMS-migrering eller et bytte av generatoren for nettstedskart. Finn nye URL-er, se hvilke sider som har falt ut av kartet, og sjekk hvilke adresser som står flere ganger i en av filene. Sammenligningen skjer i nettleseren med XML-teksten eller filene du legger inn.

## Sammenlign den gamle og den nye versjonen

Lim inn den opprinnelige XML-teksten eller velg **Åpne XML-fil** under **Før**. Legg den nyere versjonen inn under **Etter**, og velg **Sammenlign nettstedskart**. Velg **Last inn eksempel** for å se et nettstedskart der en kategori er lagt til, en gammel side er fjernet og én URL er oppført to ganger.

For store nettsteder kan du sammenligne to indekser over nettstedskart for å se hvilke underliggende kart som har blitt lagt til eller fjernet. Vil du sjekke enkeltsider, åpner og sammenligner du det tilsvarende underliggende nettstedskartet fra hver versjon.

## Slik leser du URL-forskjellene

**Lagt til** og **Fjernet** viser URL-er som bare finnes i én av versjonene. **I begge** viser adresser som finnes i begge. **Duplikater** teller forekomstene i hver fil, så en URL kan stå både her og i en annen gruppe. Skriv inn en del av en URL for å filtrere listen. Bruk **Kopier URL-er** for å ta med den filtrerte listen til en migreringssjekkliste eller et regneark.

Verktøyet sammenligner hele teksten i hvert `<loc>`-element etter å ha fjernet innledende og etterfølgende mellomrom. Et annet vertsnavn, en annen spørringsstreng eller en forskjell i avsluttende skråstrek gir ulike URL-er. Endringer i `lastmod` eller andre felt påvirker ikke URL-gruppene. Hvis en URL mangler i det nye nettstedskartet, sjekk om det er tilsiktet, og kontroller selve siden separat.
