## Uppfyller en version kraven för ett npm-beroende?

Ange versionsintervallet för ett beroende eller ett peer-beroende i `package.json` utan de omgivande citattecknen. Klistra in ett fullständigt versionsnummer per rad. Till exempel tillåter `^1.2.3` både `1.2.3` och `1.10.0` men utesluter `2.0.0`. Av dessa tre är `1.10.0` den högsta matchande versionen.

Verktyget använder npm:s bibliotek node-semver direkt i webbläsaren. Det kontrollerar bara de versioner du anger, även privata byggen. Verktyget kontaktar inte paketregistret och förutsäger inte vilken version som installeras utifrån en låsfil. När du kopierar matchande versioner behålls den ursprungliga ordningen och eventuella byggmetadata. Om två versioner har samma prioritet väljs den som står först i listan.

## Så tolkar du cirkumflex, tilde och sammansatta intervall

- **Cirkumflex** tillåter ändringar till höger om den första delen av versionsnumret som inte är noll. Exempelvis tillåter `^0.2.3` version `0.2.9` men utesluter `0.3.0`.
- **Tilde** tillåter patchuppdateringar när minor-versionen anges. Intervallet `~1.2.3` sträcker sig fram till men omfattar inte `1.3.0`.
- **Mellanslag** kombinerar villkor. I intervallet `>=1.2.0 <2.0.0` måste båda villkoren vara uppfyllda. Använd `||` för alternativ, som i `1.x || 3.x`.
- **Bindestreck** anger ett intervall som inkluderar båda gränserna när fullständiga versionsnummer anges, som i `1.2.3 - 2.0.0`. Använd `*` för att kontrollera alla stabila versioner.

## Varför utesluts en förhandsversion?

npm hoppar normalt över förhandsversioner. Intervallet `>=1.2.3-beta.1 <2.0.0` tillåter `1.2.3-beta.2` men utesluter `1.3.0-beta.1` eftersom den har en annan grundversion. En övre gräns som i utskriven form är `<2.0.0-0` utesluter även den allra första förhandsversionen av nästa huvudversion.

Byggmetadata som `+build.7` påverkar inte versionernas prioritet. En tagg som `latest` är inget versionsnummer. Öppna [JSON-formaterare](/sv/tools/json-formatter/) för att granska ett manifest. Använd [SBOM-jämförelse](/sv/tools/sbom-diff/) för att jämföra beroenden i två programvaruförteckningar.
