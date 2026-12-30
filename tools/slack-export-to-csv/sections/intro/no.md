## Samle Slack-kanaler i ett regneark

Åpne en Slack-arbeidsområdeeksport i ZIP for å samle daglige JSON-filer som `general/2024-01-01.json`. Mappen identifiserer samtalen. En direktemeldingsmappe kan vise en ID. Bare samtaler i eksporten er tilgjengelige.

Du kan også velge daglige JSON-filer samlet. Ta med `users.json` eller `org_users.json` fra samme arbeidsområde for avsendernavn. Uten mappe bruker kanalkolonnen meldingens kanal-ID hvis den finnes, ellers er den tom. Uten samsvarende profil, kontroller avsender-ID.

## Finn svar i en tråd

Hver rad er én melding. Filtrer etter kanal og sammenlign et svars `thread_ts` med foreldremeldingens `ts`. Et svar med `thread_ts` lik `1704067200.000100` tilhører for eksempel meldingen med dette tidsstempelet i samme kanal. Importer begge kolonner som tekst i Excel for å bevare alle sifre. Den lesbare tidskolonnen bruker UTC.

CSV-filen beholder eksportert tekst, inkludert Slack-omtaler og filnavn når de finnes. Botmeldinger og fildelinger er med. Administrative hendelser, redigerings- og sletteposter, ustøttede undertyper og ugyldige oppføringer telles som utelatt. Rike oppsett og reaksjoner gjenskapes ikke. Radene følger filrekkefølge. Overlappende filer kan gjenta meldinger.

## Før du deler CSV-filen

Konverteringen skjer lokalt. Lenker og vedlegg åpnes ikke. UTF-8-CSV-filen legger apostrof foran mulige regnearkformler. Kontroller meldingstekst for private opplysninger og fjern identifikatorer med [CSV-kolonnesladding](../csv-column-redactor/). For andre JSON-strukturer, prøv [JSON til CSV](../json-to-csv-converter/).
