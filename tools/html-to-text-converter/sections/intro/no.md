## Slik fjerner du HTML-tagger

Lim inn HTML-kilde fra et CMS, en e-postmal eller en nettside, eller åpne en lokal UTF-8-fil med `.html` eller `.htm`. Ren tekst oppdateres mens du redigerer. Kopier den til et notat eller skjema, eller last ned en UTF-8-TXT-fil. Hvis du kopierte et formatert utvalg fra en nettside, bruk heller [opprydding av formatert tekst](/no/tools/rich-text-cleaner/).

Konvertereren fjerner tagger og dekoder tegnreferanser. For eksempel blir `<p>A &amp; <strong>B</strong></p>` til **A & B**. Avsnitt forblir atskilt, `<br>` starter en ny linje, og lister beholder punkttegn eller nummer. Tabulatorer skiller celler i enkle tabeller. En `<pre>`-blokk beholder mellomrom og linjeskift.

## Slik beholder du lenkeadresser

Som standard blir `<a href="/map">Map</a>` til **Map**. Slå på **Ta med lenke-URL-er** for å få `Map (/map)`. Relative adresser forblir relative. Bilder bidrar med alternativ tekst når den finnes. For å beholde overskrifter og utheving som formatering, bruk [HTML til Markdown-konvertereren](/no/tools/html-to-markdown-converter/).

## Hvorfor kan teksten avvike fra nettsiden?

Nettleseren analyserer kilden lokalt uten å vise siden, kjøre skript eller be om tilknyttede ressurser. Den hopper over skript, stiler, dokumentmetadata og elementer merket med attributtet `hidden`. CSS-regler evalueres ikke, så tekst skjult av et stilark kan vises. Innhold som lastes senere av JavaScript, kan mangle. Behandle resultatet som ren tekst fordi et kodet eksempel som `&lt;b&gt;` blir til en bokstavelig `<b>`.
