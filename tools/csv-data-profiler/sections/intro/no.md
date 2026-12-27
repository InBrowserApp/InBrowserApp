## Kontroller en CSV-fil før import

Lim inn celler fra et regneark eller åpne en CSV- eller TSV-fil i UTF-8. Bekreft skilletegnet og slå av overskriftsvalget hvis første rad inneholder data. Profilen dekker alle godkjente datarader, opptil 256 KiB, 100 kolonner og 50 000 celler inkludert overskrifter. Tomme linjer hoppes over. En rad med skilletegn, men uten verdier, telles likevel.

## Forskjellige verdier og verdier som forekommer én gang

Anta at en kolonne inneholder `A7`, `B8`, `A7` og én tom celle. Antallet tomme celler er **1 av 4 (25 %)**. Det finnes **2 forskjellige verdier**, fordi A7 telles én gang i dette tallet. Bare **1 verdi forekommer én gang**, nemlig B8. Utvid kolonnen for å se de fem vanligste verdiene som ikke er tomme. Ved likt antall sorteres de etter første forekomst.

Verdiene sammenlignes som nøyaktig tekst. `01` og `1` er forskjellige, og store og små bokstaver er også forskjellige. Mellomrom beholdes, så en celle med bare mellomrom er ikke tom. Bokstavelig `NULL` og `N/A` telles også som tekst.

## Kan denne kolonnen være en nøkkel?

Før du [slår sammen CSV-filer](/no/tools/join-csv-files/), kontroller om antallet forskjellige verdier er likt antallet datarader. Da har hver rad en forskjellig verdi som ikke er tom i kolonnen. Gjentatte ID-er kan være gyldige i en ordrehistorikk. Undersøk dem i [CSV-redigeringen](/no/tools/csv-editor/) før du [fjerner duplikater](/no/tools/csv-duplicate-remover/).

Kopier eller last ned sammendraget for å dele antall uten eksempelverdier. Rapporten inneholder kolonnenavn, så kontroller om de inneholder sensitiv informasjon før deling.
