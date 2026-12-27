## Omvandla tabbar till mellanslag

Klistra in kod och välj samma tabulatorbredd som i redigeraren. **Endast indrag** ändrar mellanslag och tabbar före det första andra tecknet på varje rad. Tabbar inuti kommentarer, text och datafält bevaras. Stäng av alternativet för att även ändra tabbar mellan kolumner i en textrapport.

Med fast teckenbredd kan texterna se likadana ut. Se antalet under resultatet. Kopiera texten eller ladda ner en UTF-8-fil. Webbläsaren normaliserar radslut till LF.

## Varför en tabb kan bli färre än fyra mellanslag

Vid bredd 4 ligger tabbstoppen i kolumn 4, 8, 12 och så vidare, räknat från noll. En tabb går till nästa stopp. `→` står för en tabb och `·` för ett mellanslag.

- `→item` blir `····item`.
- Även `··→item` blir `····item` eftersom två kolumner redan är upptagna.
- Utan begränsning till indrag blir `name→42` till `name····42`. Tabben går från kolumn 4 till 8.

## Omvandla mellanslag tillbaka till tabbar

Välj **Mellanslag till tabbar** för att förkorta följder av vanliga mellanslag. Vid bredd 4 blir sex inledande mellanslag en tabb och två mellanslag. Enstaka mellanslag mellan ord bevaras. Vid ny expansion återställs kolumnlägena men teckenkombinationen kan ändras.

Varje Unicode-kodpunkt räknas som en kolumn. Terminaler kan visa breda tecken, emojier och kombinerande tecken annorlunda. Indata behandlas som vanlig text. Kontrollera strängliteraler, tabbavgränsade filer och recept i Makefile innan du sparar eftersom tabbar kan ha betydelse.

[Hitta osynliga tecken](../unicode-invisible-character-checker/) eller [ta bort extra mellanslag](../remove-extra-spaces/) i löpande text.
