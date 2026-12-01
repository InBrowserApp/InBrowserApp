## Så verifierar du en fils kontrollsumma

Välj installationsfilen, ISO-avbildningen, arkivet eller säkerhetskopian du vill kontrollera. Kopiera kontrollsumman från utgivarens versionssida eller kontrollsummefil, klistra in den under **Publicerad kontrollsumma** och välj **Verifiera kontrollsumma**. Verktyget identifierar algoritmen och jämför kontrollsumman med filens byte. Filen läses på din enhet utan att laddas upp.

## Vilka format kan jag klistra in?

Verifieraren accepterar hexadecimala MD5-, SHA-1-, SHA-256-, SHA-384- och SHA-512-värden med stora eller små bokstäver. Du kan också klistra in en rad som `SHA256 (release.zip) = …` eller hashvärdet och filnamnet från `sha256sum`. För en lista som `SHA256SUMS` söker verktyget efter det valda filnamnet. Om du har bytt namn på filen, klistra in den ursprungliga raden separat.

## Vad betyder en matchning?

En matchning bekräftar att filen ger samma hashvärde som den angivna referensen. Hämta referensen från utgivaren och välj helst SHA-256 eller starkare för nedladdningar när det finns. MD5 och SHA-1 är användbara för att jämföra äldre filer med befintliga uppgifter. Om utgivaren signerar kontrollsummorna bör du verifiera signaturen för att fastställa referensens ursprung. [Ubuntus guide för nedladdningsverifiering](https://ubuntu.com/tutorials/how-to-verify-ubuntu) visar hur kontrollerna samverkar.

## Varför matchar inte kontrollsummorna?

Kontrollera att referensen gäller samma version, operativsystem och arkitektur. Jämför filen som den laddades ned, innan du packar upp eller ändrar den. Om referensen är rätt, ladda ned filen igen från utgivaren och upprepa kontrollen. Om den fortfarande inte matchar skiljer sig de nedladdade byten fortfarande från referensen.
