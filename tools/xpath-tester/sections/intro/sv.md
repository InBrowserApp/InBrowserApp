## Testa XPath-uttryck mot XML

Klistra in XML eller öppna en UTF-8-fil. Ange ett XPath-uttryck och välj **Utvärdera XPath**. Prova en selektor med webbläsarens XPath 1.0-motor innan du använder den i en integration, ett test eller ett skript. Inmatningen och resultatet stannar i webbläsaren.

## Läs och använd resultatet

XPath kan välja noder eller returnera en sträng, ett tal eller ett booleskt värde. Matchande element visas som XML. Attribut och textnoder visas som sina värden. Läs in exemplet och använd `//ns:book/@id` för att hämta bok-ID:n eller `count(//ns:book)` för att räkna böckerna. Kopiera resultatet när du behöver använda det någon annanstans.

## Ställ frågor mot XML med namnrymder

Använd prefixen som deklareras på XML-dokumentets rotelement eller lägg till egna under **Prefix för namnrymder**. Med kopplingen `b=urn:books` kan du till exempel använda frågan `//b:book`. Om rotelementet deklarerar en standardnamnrymd tilldelar verktyget ett ledigt prefix, som `ns`, och visar det vid resultatet. Använd prefixet i elementnamnen även om det saknas i det ursprungliga XML-dokumentet.
