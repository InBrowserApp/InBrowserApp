## Hvordan eksporterer jeg en Telegram-chat til CSV?

Åpne samtalen i Telegram Desktop, bruk menyen med tre prikker og velg **Eksporter samtalehistorikk**. Velg JSON som format. Du kan fjerne valget for medier hvis du bare trenger meldingsteksten. Når eksporten er ferdig, åpner du `result.json` her.

Hvis kontoeksporten inneholder flere samtaler i `chats.list`, velger du en chat. Forhåndsvisningen og nedlastingen inneholder bare den samtalen. Åpne UTF-8-filen i [CSV-editoren](/no/tools/csv-editor/) eller [konverter CSV til Excel](/no/tools/csv-to-xlsx-converter/).

## Hva inneholder hver rad?

En melding kan inneholde ren tekst og formaterte tekstbiter. For eksempel blir `["Meet at ", {"type":"bold","text":"10"}]` til `Meet at 10` i én celle. CSV-filen beholder linjeskift og synlig lenketekst. Formatering utelates, og lenkede filer lastes aldri ned.

Hver rad inneholder chat- og meldings-ID, opprinnelig dato, avsender, meldingstekst og eventuell svar-ID eller mediebane. For systemhendelser registreres aktør og handling. Et bilde uten bildetekst kan ha en bane, men ingen tekst. Datoer beholdes som eksportert uten tidssonekonvertering.

## Hvorfor hoppes noen oppføringer over?

Oppføringer uten meldings-ID eller dato, eller med en ukjent meldingstype, hoppes over. Kontoens adressebok er ikke med i regnearket, men navn, ID-er og filbaner kan likevel identifisere personer. [Sladd sensitive kolonner](/no/tools/csv-column-redactor/) før du deler. Verdier som kan kjøres som regnearkformler, får en apostrof foran.
