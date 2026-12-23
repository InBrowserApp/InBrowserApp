## Konverter XML-poster til regnearkrader

Lim inn XML eller åpne en UTF-8-fil. Konverteren foreslår et gjentatt element. Sjekk stien og antall treff, velg komma, semikolon eller tabulator og last ned resultatet. Behandlingen skjer i nettleseren.

Med to `<item>`-elementer inni `<catalog>` gir for eksempel `/catalog/item` to rader. En oppføring som `<item id="007"><name>Tea</name></item>` gir `item/@id` og `item/name` med verdiene `007` og `Tea`. Importer ID-kolonnen som tekst for å beholde innledende nuller.

## Hvordan håndteres nøstede XML-felt?

- Elementnavn danner stier atskilt med `/`. Attributter begynner med `@`. Navneromsprefikser beholdes, mens navneromsdeklarasjoner utelates.
- Gjentatte felt får egne kolonner som `item/tag` og `item/tag[2]`. Manglende verdier og tomme felt vises som tomme celler. Kolonnene følger rekkefølgen feltene først vises i.
- Et dypere radelement utelater overordnede elementer og søskenelementer. For eksempel gir `/catalog/item/tag` én rad per tag uten vare-ID.

## Hva bør sjekkes før CSV åpnes?

Felt med skilletegn, anførselstegn eller linjeskift settes automatisk i anførselstegn. For verdier som kan kjøres som regnearkformler, tilbyr konverteren et apostrofprefiks som er slått på som standard. La det stå på for ukjente data.

CSV fungerer best for regelmessige poster. Formatet kan ikke bevare rekkefølgen på tekst blandet med underelementer eller skille manglende verdier fra tomme. For hierarkiske data, prøv [XML til JSON](/no/tools/xml-to-json-converter/). Rediger tabellen i [CSV-redigereren](/no/tools/csv-editor/).
