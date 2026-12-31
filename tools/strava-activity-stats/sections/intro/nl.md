## Je activiteitengeschiedenis downloaden van Strava

Ga op de website van Strava naar **Instellingen → Mijn account**. Kies **Aan de slag** onder ‘Je account downloaden’ en vraag je archief aan. Volg de link in de e-mail, pak het gedownloade bestand uit en kies `activities.csv` in de hoofdmap. Een los GPX-bestand of een spreadsheet waarvan je de kolomnamen hebt gewijzigd, werkt hier niet.

Je bestand wordt in deze browser verwerkt. Je hoeft hier niet in te loggen of je account te koppelen. Het overzicht bevat geen namen, beschrijvingen of routes van je activiteiten. Controleer de cijfers en de namen van de activiteitstypen voordat je een kopie deelt.

## Jaren en sporten vergelijken

Kies een jaar om te zien hoe je activiteiten over de sporten zijn verdeeld, of kies een sport om jaren te vergelijken. Combineer beide filters om één hardloop- of wielerseizoen te bekijken. Het jaar komt uit de geëxporteerde datum, zonder aanpassing aan een andere tijdzone. Elke rij telt één keer mee, ook als twee rijen dezelfde training beschrijven.

Een hardloopsessie van 5 km en een fietsrit van 20 km zijn samen 25 km, ongeveer 15,53 mijl. Kies je alleen hardlopen, dan blijft er 5 km over. Open het bijbehorende bestand in de [FIT-viewer](../fit-viewer/) om één opgenomen route te bekijken.

## Welke metingen tellen mee?

De standaardexport bevat twee kolommen met afstanden. De tool gebruikt de tweede kolom met afstanden in meters om te voorkomen dat de afgeronde weergave de uitkomst beïnvloedt. De beweegtijd (`hh:mm:ss`) telt de seconden waarin je bewoog, zonder de stops die Strava registreerde. Voor de hoogtemeters worden alle geklommen meters bij elkaar opgeteld zonder de afdalingen ervan af te trekken. De totalen worden eerst omgerekend en daarna afgerond.

Rijen zonder numerieke activiteits-ID, jaartal van vier cijfers of activiteitstype worden overgeslagen. Ontbrekende of ongeldige metingen vallen alleen buiten het bijbehorende totaal. Een training op een vaste plek kan dus meetellen als activiteit zonder afstand. Voor één hardloopsessie kun je met de [hardlooptempocalculator](../running-pace-calculator/) je tempo berekenen uit tijd en afstand.
