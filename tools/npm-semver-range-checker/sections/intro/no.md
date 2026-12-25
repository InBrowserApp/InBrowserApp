## Oppfyller versjonen kravet til en npm-avhengighet?

Skriv inn versjonsintervallet for en avhengighet eller en peer-avhengighet fra `package.json` uten anførselstegn. Lim inn ett fullstendig versjonsnummer per linje. For eksempel godtar `^1.2.3` både `1.2.3` og `1.10.0`, men utelukker `2.0.0`. Av disse tre er `1.10.0` den høyeste versjonen som oppfyller kravet.

Verktøyet bruker npm-biblioteket node-semver i nettleseren. Det sjekker bare versjonene du oppgir, også interne bygg. Det kontakter ikke pakkeregisteret og kan ikke forutsi hvilken versjon som blir installert ut fra en låsefil. Når du kopierer treffene, beholdes den opprinnelige rekkefølgen og eventuelle byggmetadata. Hvis to versjoner rangeres likt, velges den som står først i listen.

## Slik leser du intervaller med cirkumfleks, tilde og flere vilkår

- **Cirkumfleks** tillater endringer til høyre for det første tallet som ikke er null. For eksempel godtar `^0.2.3` versjonen `0.2.9`, men utelukker `0.3.0`.
- **Tilde** tillater oppdateringer av patch-versjonen når minor-versjonen er angitt. Intervallet `~1.2.3` stopper før `1.3.0`.
- **Mellomrom** kombinerer vilkår. I intervallet `>=1.2.0 <2.0.0` må begge vilkårene være oppfylt. Bruk `||` for alternativer, som i `1.x || 3.x`.
- **Bindestrek** mellom to fullstendige versjonsnumre inkluderer begge endepunktene i intervallet, som i `1.2.3 - 2.0.0`. Bruk `*` for å sjekke alle stabile versjoner.

## Hvorfor blir en forhåndsversjon utelatt?

npm hopper vanligvis over forhåndsversjoner. Intervallet `>=1.2.3-beta.1 <2.0.0` godtar `1.2.3-beta.2`, men utelukker `1.3.0-beta.1` fordi grunnversjonen er en annen. Når intervallet skrives fullt ut, utelukker en øvre grense som `<2.0.0-0` selv den aller første forhåndsversjonen av neste hovedversjon.

Byggmetadata som `+build.7` påvirker ikke rangeringen av versjonene. En tagg som `latest` er ikke en versjon. Bruk [JSON-formater](/no/tools/json-formatter/) for å undersøke en manifestfil. Med [SBOM-sammenligning](/no/tools/sbom-diff/) kan du sammenligne avhengighetene i to komponentlister for programvare.
