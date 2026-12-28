## Sammenlign to JSON-språkfiler

Lim inn originalteksten i kildefeltet og oversettelsen i oversettelsesfeltet, eller åpne to JSON-filer i UTF-8. På små skjermer vises kilden først. Rapporten oppdateres mens du redigerer. Velg en kategori for å begrense listen, og kopier deretter alle treffene, også dem utenfor de synlige radene. Begge filene blir værende i nettleseren.

## Finn manglende oversettelsesnøkler

Hvis kilden inneholder `{"menu":{"save":"Save"}}` og oversettelsen inneholder `{"menu":{}}`, er den manglende banen `$["menu"]["save"]`. En nøkkel som heter `menu.save`, vises som `$["menu.save"]`. Store og små bokstaver skilles. I JSON-lister starter indeksen på null. Hvis en hel gruppe mangler, viser rapporten gruppen én gang.

En ekstra nøkkel finnes bare i oversettelsen. En tom oversettelse er en tom streng eller en streng med bare blanktegn der kilden har tekst. Hvis en streng erstattes med et tall, objekt, en liste eller `null`, endres typen. Dupliserte nøkler i samme objekt må rettes før sammenligning.

## Kontroller plassholdere i oversatte meldinger

Hvis `Hello, {{name}}!` endres til `Bonjour, {{nom}} !`, endres også variabelen som appen søker etter. Verktøyet sammenligner enkle markører som `{{name}}`, `{count}` og `{0}`. Markørene kan flyttes, men navn, klammeparentesstil og antall forekomster må stemme.

Vanlige endringer i ordlyden ignoreres. Kontroller grammatikk, flertallsregler og komplekse ICU-meldinger separat. For en fullstendig sammenligning av verdier kan du bruke [JSON-banesammenligning](/no/tools/json-diff-path/). For tospråklige oversettelsesfiler kan du bruke [XLIFF / PO-oversettelseskontroll](/no/tools/xliff-po-translation-checker/).
