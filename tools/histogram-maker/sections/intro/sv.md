## Så skapar du ett histogram

Klistra in en serie mätvärden, poäng eller tider. Varje tal räknas som en observation, även om samma värde förekommer flera gånger. Utelämna rubriker och tusentalsavgränsare. Skilj talen åt med mellanslag, semikolon eller radbrytningar.

Histogrammet delar in området från det minsta till det största värdet i lika breda intervall som kallas klasser. Ju högre stapeln är, desto fler observationer finns i klassen. Luckor visar klasser utan observationer. I ett stapeldiagram med kategorier kan du byta plats på staplarna. I ett histogram har både ordningen och avstånden längs den vågräta axeln en numerisk betydelse.

## Vilken klass tillhör ett gränsvärde?

Exemplet innehåller 16 resultat från 50 till 100 poäng. Med fem klasser blir klassbredden 10 poäng. Ett resultat på 60 poäng tillhör den andra klassen `[60; 70)`. Den sista klassen `[90; 100]` omfattar både 90 och 100. Tillsammans utgör de två resultaten 2 av 16 observationer, alltså 12,5 %.

En hakparentes betyder att gränsvärdet ingår och en rund parentes att det ligger utanför intervallet. Värdena räknas innan gränserna avrundas för visning. Kopiera frekvenstabellen till ett kalkylblad eller ladda ner histogrammet som en skalbar SVG-fil till en rapport.

## Hur många klasser ska jag välja?

Inställningen **Automatiskt** använder Sturges regel och avrundar 1 + log₂(n) uppåt till ett heltal. Här är n antalet observationer. Du kan också välja mellan 1 och 50 klasser själv. Färre klasser gör det lättare att se fördelningens form. Fler klasser kan göra det lättare att urskilja enskilda toppar. För få klasser kan dölja grupperingar och för många kan få slumpmässiga variationer att verka betydelsefulla.

Om fördelningen har en lång svans kan du använda ett lådagram för att granska medianen, kvartilerna och eventuella utliggare.
