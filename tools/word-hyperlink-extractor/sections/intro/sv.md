## Så extraherar du hyperlänkar från Word

Välj en okrypterad `.docx`-fil på högst 32 MiB. Sök efter domän, fras eller dokumentdel. Kopiera ett mål, alla matchande mål på varsin rad eller ladda ner matchande rader som CSV. Originalet ändras inte.

Ett avtal kan till exempel visa **Visa villkor** medan målet är `https://example.org/terms`. Sök efter `example.org` för att granska varje hänvisning före publicering. Upprepade länkar hålls åtskilda så att varje förekomst kan hittas.

## Hitta en länk i Word

Dokumentdelen är det interna filnamnet. Huvudtexten finns oftast i `word/document.xml`. En sidhuvuddel som `word/header1.xml` läses en gång även om den visas på flera sidor. Styckesnummer börjar på 1 i varje del och omfattar tomma stycken och tabellceller. De beskriver den sparade strukturen, inte tryckta sidnummer.

## Vilka länkar ingår?

Verktyget läser vanliga Word-hyperlänkar i huvudtext, tabeller, sidhuvuden, sidfötter, fotnoter och slutnoter. Ett mål som `#Appendix` pekar på ett bokmärke i samma dokument. E-postlänkar behåller `mailto:` och relativa sökvägar förblir relativa.

URL:er i vanlig text, fältkoder, länkar direkt på bilder eller figurer och borttagen text ingår inte. Klistra in text i [URL-extraktorn](/sv/tools/url-extractor/) för synliga webbadresser. Använd [Word-kommentarextraktorn](/sv/tools/word-comment-extractor/) för granskningsanteckningar.

Webbläsaren besöker eller validerar inte målen. Granska dem före användning. CSV-export kan lägga till apostrofer för att förhindra att kalkylbladsformler körs. Kopiera ett mål direkt för att behålla originaltexten.
