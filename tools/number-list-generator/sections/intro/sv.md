## Generera en talföljd för ett kalkylblad

Ange start, slut och steg. Behåll **Ny rad** för att klistra in ett tal per rad i en kolumn. Välj **Tabb** för en rad över flera kolumner. Komma lägger till ett kommatecken och ett blanksteg mellan elementen i en lista på samma rad.

För serienummer anger du `007` som start, `012` som slut och `2` som steg. Lägg till `INV-` som prefix och `.txt` som suffix. Listan innehåller `INV-007.txt`, `INV-009.txt` och `INV-011.txt`. Varje namn är text. Nedladdningen sparar dem i en TXT-fil.

## Varför saknas ibland det sista talet?

Slutet är en gräns och visas bara om ett steg hamnar där. Från 10 ned till 1 med steg 2 får du `10, 8, 6, 4, 2`. Behåll steget positivt i båda riktningarna. Lika ändpunkter ger en post.

## Behåll inledande nollor när du klistrar in

Inledande nollor på någon av ändpunkterna anger minsta antal siffror. Använd `001` för tre siffror eller `1` för att börja utan utfyllnad. Formatera målcellerna som text före inklistringen så att kalkylbladet behåller nollorna.

För att numrera befintliga rader, använd [Lägg till radnummer](/sv/tools/add-line-numbers/). För slumpmässiga värden, använd [slumptalsgeneratorn](/sv/tools/random-number-generator/).
