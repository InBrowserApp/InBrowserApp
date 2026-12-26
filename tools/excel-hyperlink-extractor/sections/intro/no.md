## Hent hyperlenker fra Excel

Velg en ukryptert `.xlsx`- eller `.xlsm`-fil på opptil 32 MiB. Velg et regneark eller søk etter mål, celleadresse eller lenketekst. Kopier ett mål, alle treff med ett per linje eller last ned CSV med ark, celle, mål og tekst. Gjentatte lenker beholder sine opprinnelige plasseringer.

En produktkatalog kan for eksempel vise **Bruksanvisning** i celle B7 mens målet er `https://example.org/manual.pdf`. Eksport av bare synlig tekst ville miste adressen. En intern lenke som `#Prices!A1` peker til en celle i samme arbeidsbok.

## Hvilke lenker er med?

Verktøyet leser innsatte cellelenker og direkte formler som `=HYPERLINK("https://example.org","Guide")` med mål i anførselstegn. Et lenket område vises én gang med teksten fra første celle. Lagrede verdier kan avvike fra formateringen i Excel. Relative stier forblir relative.

Formler som bygger et mål fra andre celler, evalueres ikke. Undersøk dem i [Excel-formeluttrekk](../excel-formula-extractor/). Lenker på bilder og figurer er utelatt. For adresser i ren tekst, lim cellene inn i [URL-uttrekk](../url-extractor/).

Behandlingen skjer i nettleseren. Kontroller målene før bruk. For å hindre at regnearket tolker tekst som en formel, kan CSV-eksporten sette inn en apostrof først i et felt eller etter et skilletegn i en adresse. Kopier lenkemålet for å få den opprinnelige adressen.
