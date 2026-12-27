## Filamenttoevoer meten

Controleer na vervanging van een aandrijftandwiel of extruder hoeveel filament de printer intrekt bij een gevraagde lengte. Lees de huidige E-steps per mm in Marlin of `rotation_distance` in de Klipper-extruderconfiguratie. Houd overbrengingsverhouding en microsteps tijdens de test gelijk.

Volg de procedure van je printer om filament langzaam door te voeren. Markeer het filament ver genoeg van de extruderingang zodat de markering zichtbaar blijft. Meet vanaf de ingang tot de markering vóór en na toevoer. Kies werkelijke lengte als je de verplaatsing al kent. Meet het inkomende filament en niet de draad uit de nozzle.

Vraag bijvoorbeeld 100 mm. Als de markering van 120 mm naar 24 mm gaat, is de werkelijke toevoer `120 − 24 = 96 mm`. Dat is 4 mm of 4% te weinig.

## Waarom Marlin en Klipper tegengesteld corrigeren

- **Marlin** slaat het aantal stappen per millimeter op. Vermenigvuldig de huidige waarde met gevraagde toevoer gedeeld door werkelijke toevoer. In dit voorbeeld geeft `93 × 100 / 96 = 96.875` stappen per mm.
- **Klipper** gebruikt de verplaatsing per omwenteling. Vermenigvuldig de huidige waarde met werkelijke toevoer gedeeld door gevraagde toevoer. Hier geeft `22.68 × 96 / 100 = 21.7728`. Afgerond op drie decimalen is de nieuwe waarde `21.773`.

De calculator kopieert alleen het getal met een decimale punt en maakt nooit verbinding met de printer. Volg de firmwaredocumentatie om de instelling toe te passen en opnieuw te testen. Zie de [Klipper-handleiding voor rotation distance](https://www.klipper3d.org/Rotation_Distance.html).

## Wanneer de meting herhalen

Variëren de metingen, controleer dan slippende tandwielen, weerstand van de spoel of een gedeeltelijke verstopping vóór kalibratie. Een constante toevoer kan nog steeds slechte prints geven als de flowmultiplier van de slicer onjuist is of de hotend niet snel genoeg smelt. Controleer het [volumetrisch debiet](/nl/tools/3d-printing-flow-rate-calculator/) apart. Voor de volgende print kun je [resterend filament schatten](/nl/tools/remaining-filament-calculator/).
