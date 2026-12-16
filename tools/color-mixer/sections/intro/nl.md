## Twee kleuren online mengen

Kies twee kleuren of plak de HEX-codes. Met `#09F` en `0099FF` krijg je dezelfde kleur blauw. Bepaal met de schuifregelaar het aandeel van de tweede kleur of kies een kleurvakje om een vaste verhouding te proberen. Bij 0% zie je de eerste kleur en bij 100% de tweede.

Wil je een lichtere achtergrond voor een knop? Meng dan wit door je merkkleur. Met zwart krijg je een donkerdere tint. Controleer het contrast met de tekst voordat je de kleur gebruikt.

## Waarom de mengmethode verschil maakt

**sRGB** berekent per kanaal het gewogen gemiddelde van de gecodeerde waarden voor rood, groen en blauw. Als je `#FF0000` en `#0000FF` in gelijke delen mengt, krijg je na afronding `#800080`. Zo vind je eenvoudig het midden tussen twee RGB-codes.

**Lineair sRGB** zet de kanaalwaarden eerst om in lichtintensiteiten en rekent ze na het mengen weer terug. Gelijke delen zwart en wit geven `#BCBCBC` in lineair sRGB en `#808080` in sRGB. Het verschil valt het meest op als de twee kleuren ver uit elkaar liggen.

## Welke waarde kan ik het beste kopiëren?

HEX en RGB beschrijven dezelfde dekkende kleur, afgerond op 8 bits per kanaal. Kopieer de CSS-code als je de mengmethode en verhoudingen later wilt aanpassen. Zo mengt `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` drie delen rood met één deel blauw. CSS kan de decimalen van de kanaalwaarden behouden totdat de kleur wordt weergegeven.

Deze kleurenmenger werkt met dekkende schermkleuren. Bij verf spelen ook de pigmenten en de belichting een rol. Dezelfde mengverhouding kan er op papier dus anders uitzien.
