## Welke weerstanden bepalen de uitgangsspanning van de LM317?

De LM317 houdt de spanning tussen OUT en ADJ op ongeveer 1,25 V. Sluit R1 aan tussen OUT en ADJ en R2 tussen ADJ en massa. Door R1 loopt `1,25 / R1` ampère. Door R2 loopt ook de kleine stroom uit de ADJ-pin. Hoe groter R2, hoe meer de extra spanningsval opvalt.

- Bereken de uitgangsspanning voor twee gekozen weerstanden met `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- Bereken R2 voor een gewenste uitgangsspanning met `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

Gebruik in de formules ohm en ampère. In de calculator vul je microampères in, dus 50 µA komt overeen met 0,00005 A. Voor een uitgangsspanning van 1,25 V is R2 nul en verbind je ADJ rechtstreeks met massa.

## Hoe dicht kun je bij 5 V komen?

Met een R1 van 240 Ω en een typische stroom van 50 µA uit ADJ heb je voor 5 V een R2 van ongeveer **713,15 Ω** nodig. De dichtstbijzijnde E24-waarde is 680 Ω. Dat levert **4,82567 V** op. Bij gelijke afstand kiest de calculator de laagste weerstand. Wil je dichter bij de gewenste spanning komen? Zoek met de [calculator voor weerstandscombinaties](../resistor-combination-calculator/) een betere waarde en controleer het weerstandspaar hier.

Met een R2 van 720 Ω geeft de vereenvoudigde formule 5 V als je 0 µA invult. Bij 50 µA geven dezelfde weerstanden **5,036 V**. Dit zijn nominale waarden. De referentiespanning, de stroom uit ADJ en de toleranties van de weerstanden beïnvloeden de gemeten uitgangsspanning.

## Waarom kan de gemeten uitgangsspanning afwijken?

Volgens het [datablad van TI voor de LM317](https://www.ti.com/lit/ds/symlink/lm317.pdf) kan de vereiste minimale belastingsstroom oplopen tot 10 mA bij een verschil van 40 V tussen ingang en uitgang. Bij een R1 van 240 Ω loopt er maar ongeveer 5,21 mA door R1. Zonder voldoende extra belasting kan de uitgangsspanning boven de berekende waarde uitkomen.

Voor een goede regeling moet de ingangsspanning soms tot 3 V hoger zijn dan de uitgangsspanning. Controleer het toegestane spanningsverschil tussen ingang en uitgang, de belastingsstroom en de vermogensgrenzen van je regelaar. Het vermogen dat als warmte vrijkomt is ongeveer de spanningsval maal de belastingsstroom. Schat de junctietemperatuur met de [calculator voor koellichamen](../heat-sink-calculator/).
