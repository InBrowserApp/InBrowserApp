## Så verifierar du en fils kontrollsumma

Välj installationsfilen, ISO-avbildningen, arkivet eller säkerhetskopian du vill kontrollera. Kopiera kontrollsumman från utgivarens versionssida eller kontrollsummefil, klistra in den under **Publicerad kontrollsumma** och välj **Verifiera kontrollsumma**. Verktyget identifierar algoritmen och jämför kontrollsumman med filens byte. Filen läses på din enhet utan att laddas upp.

## Vilka format kan jag klistra in?

Verifieraren accepterar hexadecimala MD5-, SHA-1-, SHA-256-, SHA-384- och SHA-512-värden med stora eller små bokstäver. Du kan också klistra in en rad som `SHA256 (release.zip) = …` eller hashvärdet och filnamnet från `sha256sum`. För en lista som `SHA256SUMS` söker verktyget efter det valda filnamnet. Om du har bytt namn på filen, klistra in den ursprungliga raden separat.

## Verifiera en mapp mot SHA256SUMS

Välj **Flera filer** och välj mappen med dina nedladdningar. Öppna utgivarens kontrollsummefil i UTF-8 eller klistra in listan och välj sedan **Verifiera filer**. Du kan också välja enskilda filer om listan bara innehåller filnamn. Bearbetningen sker i webbläsaren.

Om listan exempelvis innehåller `images/disk.iso` och `docs/guide.pdf` väljer du mappen som innehåller både `images` och `docs`. Sökvägar är skiftlägeskänsliga och använder snedstreck. Ett inledande `./` är valfritt. Filer med samma namn i olika mappar kontrolleras separat. Tomma rader och kommentarer som börjar med `#` ignoreras.

Rapporten visar ett resultat per sökväg och algoritm. En saknad post betyder att ingen vald fil matchade sökvägen. En oläsbar fil kunde inte kontrolleras. Filer utanför listan räknas och hoppas över, inklusive kontrollsummefilen om du valde den. Välj **Visa bara problem** för att granska avvikelser eller **Ladda ned CSV-rapport** för alla listade kontrollsummor och beräknade värden.

## Vad betyder en matchning?

En matchning bekräftar att filen ger samma hashvärde som den angivna referensen. Hämta referensen från utgivaren och välj helst SHA-256 eller starkare för nedladdningar när det finns. MD5 och SHA-1 är användbara för att jämföra äldre filer med befintliga uppgifter. Om utgivaren signerar kontrollsummorna bör du verifiera signaturen för att fastställa referensens ursprung. [Ubuntus guide för nedladdningsverifiering](https://ubuntu.com/tutorials/how-to-verify-ubuntu) visar hur kontrollerna samverkar.

## Varför matchar inte kontrollsummorna?

Kontrollera att referensen gäller samma version, operativsystem och arkitektur. Jämför filen som den laddades ned, innan du packar upp eller ändrar den. Om referensen är rätt, ladda ned filen igen från utgivaren och upprepa kontrollen. Om den fortfarande inte matchar skiljer sig de nedladdade byten fortfarande från referensen.
