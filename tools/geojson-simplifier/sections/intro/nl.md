## Een GeoJSON-bestand vereenvoudigen

Open een GeoJSON-bestand met lengte- en breedtegraden in WGS 84. Stel het percentage te behouden hoekpunten in en pas de vereenvoudiging toe. Wissel op de kaart tussen Origineel en Vereenvoudigd, vergelijk het aantal hoekpunten en de bestandsgrootte en download het resultaat als GeoJSON. Door lijnen en polygoongrenzen te vereenvoudigen kan een webkaart het bestand sneller laden.

## Wat betekent het percentage?

Het percentage geldt voor hoekpunten die kunnen worden verwijderd. Bij 35% behoudt de tool bijvoorbeeld ongeveer 35% van die hoekpunten. Lijnuiteinden en knooppunten die moeten blijven, kunnen het totale percentage verhogen. Samenvallende gedeelde grenzen worden samen vereenvoudigd. De tool probeert elk polygoonobject te behouden. Kleine gaten en delen van meerdelige objecten kunnen daarbij detail verliezen.

## Wat de vereenvoudigde GeoJSON behoudt

De tool behoudt object-ID’s, eigenschappen en puntcoördinaten. Vereenvoudigde lijnen en polygonen gebruiken lengte- en breedtegraden. Gebruik het oorspronkelijke bestand als je hoogtegegevens van die geometrieën nodig hebt. Bekijk het resultaat op de gewenste kaartschaal voordat je een laag percentage gebruikt. Het oorspronkelijke bestand, de kaartweergave en de verwerking blijven in je browser.
