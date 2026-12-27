## Skjul kolonner i en CSV-fil

Åpne en UTF-8-fil eller lim inn celler fra et regneark. Første rad må inneholde unike kolonnenavn. Kontroller at skilletegnet gir kolonnene du forventer før du velger hva som skal skjules. Behandlingen blir i denne nettleserfanen.

- **Behold** bevarer kolonnen og verdiene.
- **Fjern** fjerner hele kolonnen, inkludert overskriften.
- **Masker** erstatter hver verdi som ikke er tom med `***`. Tomme felt forblir tomme.
- **Erstatt med ID-er** gir hver ulike ikke-tomme verdi en løpende ID innenfor kolonnen. Sammenligningen er nøyaktig og tar hensyn til store og små bokstaver og mellomrom.

## Del et eksempel uten kundenavn

Anta at den første kolonnen inneholder `Mina`, `Leo` og `Mina` for tre bestillinger. Erstatt kolonnen med ID-er for å få `ID-1-1`, `ID-1-2` og `ID-1-1`. Fjern e-postkolonnen og behold bestillingsbeløpene. Mottakeren kan gruppere den første og tredje bestillingen uten å se kundens navn.

ID-ene tildeles separat for hver kolonne i rekkefølgen verdiene først vises. De kan endres når du endrer rekkefølgen på radene. Ikke bruk dem til å koble kunder mellom ulike eksporter.

## Kontroller resultatet før du deler det

Å erstatte identifikatorer er pseudonymisering. Uvanlige datoer, steder, fritekst eller gjentatte mønstre kan fortsatt avsløre identiteter. Verktøyet oppdager ikke personopplysninger automatisk. Kontroller overskriftene, alle beholdte kolonner og hele den eksporterte filen. Bruk [tekstsladding](../text-redactor/) for sensitive formuleringer i notater.

Kopier resultatet som tabulatordelt tekst til et regneark eller last ned en UTF-8 CSV-fil. En apostrof legges foran mulige formler ved eksport. Helt tomme kildelinjer hoppes over. Bruk [CSV-redigereren](../csv-editor/) for å rette enkeltceller.
