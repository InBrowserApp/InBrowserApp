## Een passief tweewegfilter voor luidsprekers berekenen

Vul de scheidingsfrequentie in hertz en de impedantie van elke driver in ohm in. Heb je impedantiecurven, gebruik dan als benadering de absolute waarde van de impedantie rond de scheidingsfrequentie. De nominale impedantie is een grove schatting. De gelijkstroomweerstand die je met een multimeter meet, kan daar flink van afwijken.

Beide takken worden op dezelfde versterkeruitgang aangesloten. De twee cirkels links in elk schema zijn de ingangsklemmen. De rechthoek rechts stelt de driver voor als een weerstand. Een spoel (L) in serie met de woofer dempt hoge frequenties. Een condensator (C) in serie met de tweeter dempt lage frequenties. Bij tweedeordefilters komt er parallel aan elke driver een component bij.

## Welk filter kies je?

Bij een eersteordefilter neemt het niveau af met 6 dB per octaaf en bij beide tweedeordefilters met 12 dB per octaaf. Die hellingen gelden ver in de sperband. Op de scheidingsfrequentie ligt het niveau per tak bij een eersteordefilter en een tweedeorde-Butterworthfilter ongeveer 3 dB lager dan in de doorlaatband. Bij een tweedeorde-Linkwitz–Rileyfilter is dat ongeveer 6 dB per tak.

Neem bijvoorbeeld een tweedeorde-Butterworthfilter op 2.500 Hz met een woofer van 8 Ω en een tweeter van 6 Ω. Voor de woofer heb je **0,7203 mH in serie en 5,627 µF parallel** nodig. Voor de tweeter gebruik je **7,503 µF in serie en 0,5402 mH parallel**.

## Formules en praktische beperkingen

Met hoekfrequentie `ω = 2πf` en belastingsweerstand `R` per tak geldt voor de eerste orde `L = R/ω` voor de woofer en `C = 1/(ωR)` voor de tweeter. Voor de tweede orde gebruik je in elke tak `L = R/(ωQ)` en `C = Q/(ωR)`. Neem `Q = 1/√2` voor Butterworth en `Q = 0.5` voor Linkwitz–Riley. De uitkomsten zijn in henry en farad.

Bij een ideaal tweedeordefilter is het faseverschil tussen de uitgangen op de scheidingsfrequentie 180°. Bij een Linkwitz–Rileyfilter van de tweede orde met in de tijd uitgelijnde drivers wordt vaak één driver omgepoold. De juiste polariteit hangt af van de respons en de plaatsing van de drivers. Controleer de aanbevolen minimale scheidingsfrequentie en filterhelling voor de tweeter, de belastbaarheid van de componenten en de belasting van de versterker. Meet de afgewerkte luidspreker, want impedantie, gevoeligheid en spoelweerstand beïnvloeden het resultaat.

Controleer een component bij een bepaalde frequentie met de [reactantiecalculator](../reactance-calculator/) en schat het geluidsdrukniveau op de luisterplek met de [SPL-calculator voor luidsprekers](../speaker-spl-calculator/).
