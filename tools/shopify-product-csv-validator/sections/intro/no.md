## Sjekk en produkt-CSV før import til Shopify

Åpne CSV-filen du vil importere, eller lim den inn i **Produkt-CSV**. Velg **Legg til nye produkter** eller **Oppdater eksisterende produkter**. Kontrollen viser hvilken rad i regnearket du bør endre, og hva du skal rette. Velg **Prøv eksempel** for å se en duplisert variant og en ugyldig pris. CSV-filen behandles i nettleseren.

## Rett kolonneoverskrifter og grupper variantrader

Nye produkter krever kolonnen `Title`. Hvis du legger til varianter eller oppdaterer produkter, trenger du også `URL handle`. Kontrollen gjenkjenner vanlige eldre kolonneoverskrifter som `Handle` og `Variant Price`. Behold overskriftene fra Shopify-eksporten, bruk komma mellom kolonnene og lagre filen med UTF-8-koding.

Hold alle radene for ett produkt samlet, med samme handle-verdi. Skriv produkttittelen på første rad og gi hver variant sin egen kombinasjon av alternativverdier. En skjorte kan for eksempel ha én rad for `Black` og én for `Blue` med samme handle-verdi. Hvis du vil legge til et ekstra bilde, bruker du en rad med bare handle-verdien og opplysningene om produktbildet.

## Les rapporten og sjekk på nytt

Finn det oppgitte radnummeret i regnearket og regn overskriftsraden som rad 1. Rett først feilene. Gå deretter gjennom advarslene om forhold som avhenger av importinnstillingene. Endre for eksempel en pris fra `$19.99` til `19.99`. Lagre eller lim inn den korrigerte CSV-filen og velg **Sjekk CSV** på nytt.

Kontrollen gjelder innholdet i filen. Under import sjekker Shopify butikkinnstillinger, eksisterende produkter og varianter og om bildene er tilgjengelige. Se [CSV-formatet for Shopify-produkter](https://help.shopify.com/en/manual/products/import-export/using-csv) for kolonnebeskrivelser og et eksempel på en eksport.
