## Relatief risico berekenen uit een 2×2-tabel

Vergelijk twee onafhankelijke groepen die gedurende dezelfde periode zijn gevolgd. Voer het aantal gebeurtenissen in de eerste kolom in en het aantal zonder gebeurtenis in de tweede. Tel elke waarneming eenmaal. Groep B is de referentie. U kunt twee rijen uit een spreadsheet plakken zonder labels of totalen. De berekeningen blijven in uw browser.

Stel dat 20 van de 100 bestellingen uit magazijn A te laat aankwamen, tegenover 10 van de 100 uit magazijn B. Laad het voorbeeld of plak deze aantallen.

```text
20 80
10 90
```

Het risico op een late levering is 20% in A en 10% in B. Het relatieve risico is 2: een late levering was in A tweemaal zo waarschijnlijk. Het absolute verschil is 10 procentpunten. Bij omwisseling van de rijen is de risicoratio 0,5 en het verschil −10 procentpunten.

## Risicoratio en oddsratio

Het risico deelt het aantal gebeurtenissen door het groepstotaal. De odds delen het aantal gebeurtenissen door het aantal zonder gebeurtenis. In het voorbeeld is de oddsratio `(20/80)/(10/90) = 2.25`. De odds zijn 125% hoger, terwijl het risico 100% hoger is. De twee ratio’s kunnen bij veelvoorkomende uitkomsten sterk verschillen.

Als waarnemingen op uitkomst zijn geselecteerd, zoals in een patiënt-controleonderzoek, kunnen de rijverhoudingen doorgaans geen risico’s in de populatie schatten. Gebruik bij dat ontwerp de oddsratio. Overweeg voor gepaarde waarnemingen bij dezelfde personen de [McNemar-toets](../mcnemar-test-calculator/).

## De 95%-betrouwbaarheidsintervallen lezen

De calculator gebruikt de logmethode van Katz voor het relatieve risico en de logmethode van Woolf voor de oddsratio van de steekproef. Elk interval wordt op logaritmische schaal berekend en teruggetransformeerd. In het voorbeeld lopen de benaderde intervallen van 0,987 tot 4,05 voor RR en van 0,994 tot 5,09 voor OR. Beide bevatten 1, dus ondanks de puntschattingen zijn de gegevens verenigbaar met geen verschil.

Een cel met nul onderdrukt beide intervallen. De calculator behoudt de oorspronkelijke aantallen zonder 0,5 toe te voegen. Voor kleine onafhankelijke steekproeven biedt [Fishers exacte toets](../fishers-exact-test-calculator/) een exacte toets op samenhang. Gebruik de [betrouwbaarheidsintervalcalculator](../confidence-interval-calculator/) om één gebeurtenispercentage te schatten.
