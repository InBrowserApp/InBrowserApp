## Så beräknar du SGD och MGM för flera tal

Skriv in två eller fler heltal eller klistra in en kolumn från ett kalkylark. Mellanslag, kommatecken och radbrytningar skiljer talen åt. Skriv därför `1200` för tolvhundra. Båda svaren uppdateras medan du skriver. Öppna **Uträkning steg för steg** för att se hur varje nytt tal påverkar beräkningen.

Välj **Ladda exempel** för att prova med `12, 18, 24`. Den största gemensamma delaren (SGD), även kallad största gemensamma faktor, är **6**. Den minsta gemensamma multipeln (MGM) är **72**. I engelska uppgifter används GCD, GCF eller HCF för SGD och LCM för MGM.

## När använder jag SGD och när använder jag MGM?

**Dela upp i lika stora grupper.** Du vill fördela 12 blyertspennor, 18 klistermärken och 24 kort på så många påsar som möjligt. Om alla påsar ska ha samma innehåll och inget får bli över kan du fylla 6 påsar. Varje påse får 2 pennor, 3 klistermärken och 4 kort. SGD är det största tal som delar 12, 18 och 24 utan rest.

**Hitta nästa gemensamma avgång.** Tre bussar avgår samtidigt. De går med 12, 18 respektive 24 minuters mellanrum. Efter 72 minuter avgår de samtidigt igen för första gången. För positiva heltal är MGM det minsta positiva tal som är en multipel av alla talen. Det ger också minsta gemensamma nämnare för bråk som `1/12`, `1/18` och `1/24`. Använd [Bråkkalkylator](/sv/tools/fraction-calculator/) för att addera två bråk i taget eller förkorta svaret.

## Så fungerar beräkningen

Euklides algoritm bestämmer SGD genom upprepad division med rest. För 18 och 12 får du `18 = 1 × 12 + 6` och `12 = 2 × 6 + 0`. Den sista resten som är skild från noll är 6. För att få MGM delar du det ena talet med 6 och multiplicerar resultatet med det andra. Det ger `12 ÷ 6 × 18 = 36`.

När du tar med nästa tal fortsätter du de båda beräkningarna var för sig. SGD för 6 och 24 är fortfarande 6. För att beräkna MGM för **36** och **24** använder du deras egen största gemensamma delare, som är 12. Då får du `36 ÷ 12 × 24 = 72`.

## Hur hanteras negativa tal och noll?

Kalkylatorn använder talens absolutbelopp, så `-12, 18` ger 6 och 36. Om något av talen är noll blir MGM noll. SGD för 0 och 18 är 18. Om alla talen är noll använder den här kalkylatorn 0 för båda svaren. Beräkningarna görs med heltal, så även stora svar är exakta och alla siffror följer med när du kopierar dem.
