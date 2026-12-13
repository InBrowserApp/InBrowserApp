## Konverter PDF til Markdown

Åpne en PDF med markerbar tekst. Konvertereren leser sidene på enheten din og viser Markdown-kilden. Kontroller overskrifter og lister, og kopier resultatet til notatene dine eller last ned en UTF-8-kodet `.md`-fil. Du kan kontrollere formateringen i [Markdown-forhåndsvisningen](../markdown-previewer/).

## Behold sidehenvisninger i notatene

Slå på sidetall for å sette inn kommentarer som `<!-- page: 3 -->` før hver side. De hjelper deg med å finne et sitat i originalen og er skjult i de fleste gjengitte Markdown-visninger. Slå av valget for sammenhengende notater. Dette endrer forhåndsvisningen, utklippstavleteksten og den nedlastede filen.

## Hvilke PDF-filer fungerer best?

Rapporter, utdelingsark og artikler med én kolonne og et tekstlag fungerer best. Konvertereren anslår overskrifter ut fra skriftstørrelsen, slår sammen tekst som er brutt over linjer og gjenkjenner enkle punktlister og nummererte lister. Markdown-tegn i kilden maskeres slik at bokstavelige parenteser og stjerner fortsatt er lesbare.

Kolonner kan blandes, tabellceller løpe sammen og topp- eller bunntekst gjentas. Kontroller dette mot originalen. For redigerbare rader og kolonner kan du prøve [Trekk ut PDF-tabeller](../extract-pdf-tables/). Bilder, diagrammer, innebygde filer og visuell formatering utelates.

## Hva om en side mangler?

En skanning kan bare inneholde et bilde. Sider uten uttrekkbar brødtekst merkes. Bruk først [PDF OCR](../pdf-ocr/) til å legge til et søkbart lag, og åpne deretter PDF-resultatet her. For ren tekst uten Markdown-syntaks bruker du [PDF-tekstuttrekkeren](../pdf-text-extractor/).
