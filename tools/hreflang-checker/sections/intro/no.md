## Sjekk HTML eller et XML-nettstedskart

Lim inn head-delen av sidens HTML eller åpne en lokal HTML-fil for å sjekke de alternative lenkene. Oppgi nettadressen til den publiserte siden hvis HTML-koden mangler en absolutt kanonisk nettadresse. Velg **XML-nettstedskart** for å sjekke `xhtml:link`-oppføringer i et nettstedskart. Verktøyet sjekker kilden du legger inn, direkte i nettleseren.

## Les språkkoder og alternative nettadresser

Bruk en støttet språkkode som `en`, eventuelt med en kode for skriftsystem eller region som i `zh-Hans` eller `en-GB`. Bruk `x-default` hvis du vil angi en standardside. Alle alternative lenker trenger en absolutt nettadresse. Hvis samme språkkode forekommer flere ganger på én side, kan det bli uklart hvilken versjon lenken skal vise til.

## Sjekk selvreferanser og returlenker

En side som bruker hreflang, bør også lenke til seg selv. Når nettstedskartet inneholder den alternative siden, kan verktøyet sjekke om den lenker tilbake til kildesiden. **Returlenke ikke sjekket** betyr at kilden ikke inneholder nok informasjon til å bekrefte lenken. Legg inn et nettstedskart med begge sidene for å sammenligne dem i samme sjekk.

## Gå gjennom resultatene før publisering

Start med sidene der verktøyet fant problemer. Rett HTML-koden eller nettstedskartet, og sjekk den oppdaterte kilden på nytt. Kontroller at alle alternative lenker peker til riktig publisert språkversjon. [Google Search Centrals veiledning om språk- og regionsversjoner](https://developers.google.com/search/docs/specialty/international/localized-versions)
