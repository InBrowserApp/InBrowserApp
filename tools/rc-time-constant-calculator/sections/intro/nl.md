## Hoe lang duurt het opladen van een condensator?

Voer weerstand en capaciteit in en kies opladen of ontladen. Stel de verstreken tijd in om de condensatorspanning op dat moment te zien. Voer een doelspanning in om de tijd tot het passeren van die drempel te vinden. Deze twee metingen zijn onafhankelijk.

De RC-tijdconstante is `τ = R × C`. Met ohm en farad krijg je seconden. Bij **10 kΩ en 100 µF** is de tijdconstante **1 s**. Verdubbeling van een van beide verdubbelt de tijd tot dezelfde fractie van de spanningsverandering.

- **Opladen** van nul naar een constante voeding volgt `V(t) = Vs × (1 − exp(−t/τ))`. Bij 5 V bereikt de condensator na 1 s ongeveer 3,161 V en passeert 3,3 V na ongeveer 1,079 s.
- **Ontladen** via de weerstand volgt `V(t) = V₀ × exp(−t/τ)`. Vanaf 5 V resteert na 1 s ongeveer 1,839 V. In beide richtingen duurt de helft van de verandering hier ongeveer 0,693 s.

## Waarom vijf tijdconstanten?

Na één tijdconstante is ongeveer 63,2% van de spanningsverandering voltooid; na vijf ongeveer 99,33%. De ideale curve nadert de eindspanning asymptotisch, dus kies een doel strikt tussen nul en de volledige spanning.

Gebruik voor een RC-vertraging de schakeldrempel uit het datablad. Het model veronderstelt constante weerstand en capaciteit zonder lekstroom of extra belasting. Toleranties en belasting kunnen de vertraging veranderen. Zie voor afsnijfrequentie en fase het [RC- en RLC-Bode-diagram](../rc-rlc-bode-plot/).
