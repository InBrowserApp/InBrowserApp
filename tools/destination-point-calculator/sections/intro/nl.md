## Coördinaten vinden met peiling en afstand

Om een waypoint te projecteren vanuit een geocachingaanwijzing of veldnotitie, vul je eerst de breedtegraad en dan de lengtegraad van het startpunt in. Gebruik decimale graden, bijvoorbeeld `51.5074, -0.1278`. Scheid bij decimale komma’s de twee getallen met een puntkomma. Zet zo nodig eerst [graden, minuten en seconden](../dms-coordinate-converter/) om.

Vul de richting met de klok mee vanaf het ware noorden in. Een peiling van 0° of 360° wijst naar het noorden, 90° naar het oosten, 180° naar het zuiden en 270° naar het westen. Een magnetische kompaswaarde moet worden gecorrigeerd voor lokale magnetische declinatie. Kies een afstandseenheid en kopieer de bestemming of gebruik die als start van de volgende etappe. Coördinaten blijven in je browser.

## Hoe het eindpunt wordt berekend

De berekening volgt een geodeet op de WGS 84-ellipsoïde. Vanaf `0, 0` brengt 111319,49 m oostwaarts langs de evenaar je naar ongeveer `0, 1`. Bij het kruisen van de 180°-meridiaan wisselt de lengtegraad tussen oost en west.

De eindpeiling is de reisrichting bij aankomst. Die kan afwijken van de beginpeiling doordat meridianen samenkomen. De berekening houdt geen rekening met wegen, hoogte of terrein. Gebruik [afstand tussen GPS-coördinaten](../latitude-longitude-distance-calculator/) voor de kortste afstand over het oppervlak en de beginpeiling tussen twee bekende punten.
