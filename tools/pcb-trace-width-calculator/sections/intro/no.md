## Velge banebredde på kretskort

Skriv inn kontinuerlig strøm, kobbertykkelse og tillatt temperaturøkning. Sammenlign ytre og indre lag før du ruter en strømforsyningsbane. For å kontrollere en eksisterende bane velger du **Beregn strøm** og skriver inn den minste bredden i millimeter eller mil. Én mil er 0,001 tomme eller 0,0254 mm.

Trekk omgivelsestemperaturen fra ønsket banetemperatur. For et kort på 40 °C og en ønsket banetemperatur på 50 °C skriver du inn 10 °C. Kobbervekt oppgis i unser per kvadratfot. Forvalgene bruker 35 µm per oz/ft². Velg egendefinert tykkelse hvis produsenten oppgir en annen ferdig tykkelse.

## Eksempel for en bane på 2 A

Med 35 µm kobber og 10 °C økning er estimatet **0,78144 mm** på et ytre lag og **2,0329 mm** på et indre lag. Modellen antar at baner på overflaten lettere avgir varme. Rund bredden opp til et praktisk rutingsrutenett og kontroller de smaleste partiene i [Gerber-viseren](../gerber-viewer/).

## Formel og grenser

Den vanlige IPC-2221-kurvetilpasningen er `I = k × ΔT^0.44 × A^0.725`. Strømmen I er i ampere, ΔT i grader Celsius og kobbertverrsnittet A i kvadratmil. Koeffisienten k er 0,048 for ytre lag og 0,024 for indre lag. For å finne bredden beregner du arealet og deler på kobbertykkelsen i mil.

Kalkulatoren markerer ekstrapolering over 400 mil bredde, 35 A på ytre eller 17,5 A på indre lag, utenfor 10–100 °C økning eller 0,5–3 oz/ft² kobber. Også innenfor disse områdene kan nærliggende plan, luftstrøm, vianer og kortoppbygging endre temperaturen. Kontroller kritiske konstruksjoner mot IPC-2152 og test det faktiske kortet.

Dette termiske estimatet fastsetter ikke et akseptabelt spenningsfall. Lange baner kan trenge mer kobber. Bruk [Ohms lov](../ohms-law-calculator/) for å kontrollere spenningsfallet ved kjent banemotstand.
