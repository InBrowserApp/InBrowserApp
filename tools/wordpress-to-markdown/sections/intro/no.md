## Slik eksporterer du WordPress-innlegg til Markdown

Åpne **Verktøy → Eksporter** i kontrollpanelet i WordPress. Velg alt innhold, innlegg eller sider og last ned eksportfilen. WordPress kaller dette XML-formatet **WXR** (WordPress eXtended RSS). Får du en ZIP-fil, pakker du den ut først og åpner én XML-fil om gangen. For store nettsteder kan du eksportere innlegg for én periode om gangen.

Søk etter tittel for å se Markdown-kildekoden til et innlegg eller en side. Kopier teksten, last ned én `.md`-fil eller lagre alle konverterte filer i en ZIP-fil. Søket filtrerer bare listen i forhåndsvisningen.

## Hva inneholder hver fil?

YAML-blokken øverst inneholder tittel, innholdstype, opprinnelig identifikator (slug), publiseringsdato, kategorier og stikkord når disse er tilgjengelige. Et innlegg med identifikatoren `river-walk` kan for eksempel få filnavnet `1-river-walk.md`. Tallet først i filnavnet skiller filer med samme identifikator fra hverandre.

Overskrifter, lister, uthevinger, lenker og kode konverteres fra det lagrede innholdet. Overskriften `<h2>Rute</h2>` blir til `## Rute`. Sjekk kortkoder, egendefinerte blokker, tabeller og innebygd innhold manuelt. Verktøyet kan ikke kjøre WordPress-utvidelser eller gjenskape et tema.

## Hva holdes utenfor ZIP-filen?

Bare publiserte innlegg og sider uten passordbeskyttelse tas med. Utkast, private innlegg, vedlegg og egendefinerte innleggstyper telles som utelatte elementer. Kommentarer, passord og egendefinerte felt utelates.

Bildelenkene peker fortsatt til de opprinnelige adressene. Ta en egen sikkerhetskopi av mediefilene før du stenger nettstedet. Sjekk Markdown-teksten og lenkene før du publiserer eller åpner teksten i et program som laster inn eksterne bilder. Bruk [kontroll av lokale Markdown-lenker](/no/tools/markdown-local-link-checker/) etter at du har flyttet filer, eller [HTML til Markdown-konverteren](/no/tools/html-to-markdown-converter/) for ett enkelt HTML-fragment.
