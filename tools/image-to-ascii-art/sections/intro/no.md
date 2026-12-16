## Gjør et bilde om til ASCII-kunst

Velg et stillbilde i PNG, JPEG eller WebP, eller prøv eksemplet. Juster bredden etter hvor du skal lime inn teksten. Begynn med 80 tegn for et terminalvindu eller prøv 120 for flere detaljer. Kopier resultatet eller last ned en ren tekstfil.

En tydelig silhuett mot en enkel bakgrunn fungerer vanligvis bedre enn en travel scene. Bruk [bildebeskjæreren](/no/tools/image-cropper/) for å fjerne forstyrrende elementer eller fokusere på et ansikt.

## Slik blir bildet til tekst

Hvert tegn representerer lysstyrken i et lite område. På lys bakgrunn bruker mørke områder tette tegn som `@` og `#`. Lyse områder bruker punktum eller mellomrom. Inverter tilordningen for lys tekst på mørk bakgrunn. Gjennomsiktige områder blandes med valgt bakgrunn.

De fleste tegn med fast bredde er høyere enn de er brede. Konvertereren behandler hver celle som dobbelt så høy som bred. Et kvadratisk bilde med 80 tegn i bredden gir derfor 40 linjer. Resultatet er begrenset til 320 linjer.

## Hold bildet justert

Bruk en skrifttype med fast tegnbredde og behold mellomrom og linjeskift. For en Markdown-README limer du kunsten inn i en avgrenset kodeblokk. Hvis linjene brytes, reduser bredden. TXT-filen inneholder bare tegn og bruker derfor fargene og skrifttypen i tekstredigereren.

For å lage store bokstaver fra en frase, prøv [ASCII-kunstgeneratoren](/no/tools/ascii-art-generator/). For å hente ut skrevne ord fra et bilde, bruk [bilde til tekst (OCR)](/no/tools/image-to-text-converter/).
