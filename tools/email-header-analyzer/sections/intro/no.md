## Kopier de opprinnelige e-posthodene

Åpne meldingskilden og kopier hele meldingshodet, eller åpne en lagret EML-fil. Velg **Vis originalen** fra menyen Mer i Gmail-meldingen. I Outlook finner du Internett-meldingshodene i meldingsdetaljene. Verktøyet bruker hodedelen av meldingen og behandler den lokalt i nettleseren. Se veiledningene for [Gmail](https://support.google.com/mail/answer/29436?hl=en) og [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Les SMTP-leveringsruten

E-postservere legger til et `Received`-hode øverst når de tar imot en melding. Tidslinjen snur rekkefølgen på feltene slik at det eldste registrerte hoppet kommer først. Hvert hopp viser avsender- og mottakerserver, protokollen hvis den er oppgitt, og det registrerte tidspunktet i UTC. Åpne **Received-hode** for å sammenligne de tolkede opplysningene med det opprinnelige feltet. Se [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) og [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Tolk forsinkelser mellom hopp

Forsinkelsen er forskjellen mellom to påfølgende registrerte tidspunkt. I eksempelet registrerer avsender- og mottakerserveren meldingen med 42 sekunders mellomrom. Manglende tidsstempler gir hull i tidslinjen. Hvis et tidsstempel er tidligere enn det forrige hoppet, kan du sjekke om serverklokkene går ulikt. Meldingshodene beskriver ruten som er registrert i denne kopien av meldingen. Bruk loggene til e-postleverandøren for å bekrefte hvor en forsinkelse oppstod eller om meldingen kom fram til innboksen.
