## Åpne en Arrow- eller Feather-fil

Velg **Åpne datafil** eller slipp en `.arrow`- eller `.feather`-fil i visningen. Apache Arrow IPC-filer og -strømmer støttes. Feather v2 bruker det samme Arrow IPC-filformatet. Visningen leser ukomprimerte data og data komprimert med LZ4 eller Zstandard. Hvis du har en Feather v1-fil, kan du lagre den som Feather v2 i programmet som opprettet den.

## Bla gjennom rader og les skjemaet

Bruk sidekontrollene under **Data** for å bla gjennom postene. Velg en celle for å se hele verdien, inkludert lange tekster, lister og nøstede poster. Tabellen viser manglende verdier som `null`. Under **Skjema** kan du kontrollere datatypen til hver kolonne, følge de innrykkede feltene i nøstede typer og se om et felt kan inneholde nullverdier.

## Kontroller tall og tidsstempler lokalt

Visningen bevarer sifrene i 64-biters heltall og desimaltall. Tidsstempler med tidssone vises i UTC, og den opprinnelige tidssonen og presisjonen er angitt i skjemaet. Filen dekodes i en nettleserarbeider på enheten din. Hvor stor fil du kan åpne, avhenger av tilgjengelig minne i nettleseren.
