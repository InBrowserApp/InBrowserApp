## Skriv in ett linjärt ekvationssystem

Välj 2 × 2 för två ekvationer med x och y eller 3 × 3 för tre ekvationer med x, y och z. Flytta alla termer med variabler till vänsterledet och konstanterna till högerledet. Ange koefficienterna i samma ordning på varje rad. För `x − 2y = 5` skriver du `1`, `-2` och `5`. Skriv 0 om en variabel saknas. Använd bråk som `1/3` för att undvika avrundning.

Anta att sju biljetter såldes för sammanlagt 18 euro. En barnbiljett kostar 2 euro och en vuxenbiljett 3 euro. Med x barnbiljetter och y vuxenbiljetter får vi `x + y = 7` och `2x + 3y = 18`. Det såldes tre barnbiljetter och fyra vuxenbiljetter. Sätt in värdena för att kontrollera båda summorna. Antalet biljetter är `3 + 4 = 7` och intäkten är `2 × 3 + 3 × 4 = 18`.

## Följ elimineringen steg för steg

Den utökade matrisen har en rad per ekvation. Den sista kolumnen innehåller ekvationernas högerled. Vid Gauss–Jordan-elimination byter du plats på två rader, dividerar en rad med ett tal som inte är noll eller adderar en multipel av en rad till en annan. Lösningsmängden är densamma efter varje radoperation.

I biljettexemplet betyder `R2 ← R2 − 2 × R1` att du subtraherar det dubbla av den första raden från den andra. Då återstår `y = 4`. Om du drar bort det värdet från 7 får du `x = 3`.

## Hur många lösningar finns det?

- **En enda lösning** innebär att varje variabel har ett bestämt värde.
- **Ingen lösning** innebär att en rad ger en motsägelse som `0 = 3`.
- **Oändligt många lösningar** innebär att minst en variabel är fri och att det inte finns någon motsägelse. I systemet `x + y = 7` och `2x + 2y = 14` kan du välja vilket reellt tal t som helst för y. Då är `x = 7 − t`.
