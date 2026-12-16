## Så tar du bort HTML-taggar

Klistra in HTML-källa från ett CMS, en e-postmall eller en webbsida, eller öppna en lokal UTF-8-fil med `.html` eller `.htm`. Den rena texten uppdateras medan du redigerar. Kopiera den till en anteckning eller ett formulär eller ladda ned en UTF-8-TXT-fil. Om du kopierade ett formaterat urval från en webbsida använder du i stället [rensaren för formaterad text](/sv/tools/rich-text-cleaner/).

Omvandlaren tar bort taggar och avkodar teckenreferenser. Till exempel blir `<p>A &amp; <strong>B</strong></p>` till **A & B**. Stycken förblir separata, `<br>` börjar en ny rad och listor behåller punkter eller nummer. Tabbar skiljer celler i enkla tabeller. Ett `<pre>`-block behåller mellanslag och radbrytningar.

## Så behåller du länkadresser

Som standard blir `<a href="/map">Map</a>` till **Map**. Aktivera **Inkludera länk-URL:er** för att få `Map (/map)`. Relativa adresser förblir relativa. Bilder bidrar med alternativ text när sådan finns. För att behålla rubriker och betoning som formatering använder du [HTML till Markdown-omvandlaren](/sv/tools/html-to-markdown-converter/).

## Varför kan texten skilja sig från webbsidan?

Webbläsaren analyserar källan lokalt utan att visa sidan, köra skript eller begära länkade resurser. Den hoppar över skript, stilar, dokumentmetadata och element markerade med attributet `hidden`. CSS-regler utvärderas inte, så text som döljs av en stilmall kan visas. Innehåll som laddas senare av JavaScript kan saknas. Behandla resultatet som ren text eftersom ett kodat exempel som `&lt;b&gt;` blir ett bokstavligt `<b>`.
