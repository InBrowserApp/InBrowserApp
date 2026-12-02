## Bereken de versterking van een opamp of kies een terugkoppelweerstand

Kies een inverterende versterker, een niet-inverterende versterker of een spanningsvolger. Kies **Versterking met terugkoppeling** om de versterking met twee weerstanden te berekenen, of **Terugkoppelweerstand** om de benodigde weerstand voor de gewenste versterking te vinden. Het schakelschema toont waar van toepassing de ingangsweerstand Rᵢₙ, de referentieweerstand Rg en de terugkoppelweerstand Rf. Bij een spanningsvolger is de uitgang direct verbonden met de inverterende ingang. De versterking is dan 1.

Een inverterende versterker heeft een versterking van −Rf/Rᵢₙ, inclusief minteken. Een niet-inverterende versterker heeft een versterking van 1 + Rf/Rg. Een referentieweerstand van 10 kΩ en een terugkoppelweerstand van 90 kΩ geven bijvoorbeeld een niet-inverterende versterking van 10 V/V. Met een referentiespanning van 0 V geeft een ingangsspanning van 0,2 V dan een ideale uitgangsspanning van 2 V.

## Stel de referentiespanning in en controleer het uitgangsspanningsbereik

Voor de schakelingen met weerstanden geldt Vout = Vref + A × (Vin − Vref), waarbij A de versterking met teken is. In de inverterende schakeling staat Vref op de niet-inverterende ingang. In de niet-inverterende schakeling is Rg verbonden met Vref. Stel de referentie in op 0 V als de schakeling massa als referentie gebruikt, of voer de gewenste voorspanning in.

Stel de onder- en bovengrens van de uitgangsspanning in voor de opamp en belasting die je wilt gebruiken. De rekenhulp toont de ideale uitgangsspanning en begrenst die als ze buiten het ingevoerde bereik valt. Is de ideale uitgangsspanning bijvoorbeeld 6 V en de bovengrens 4,5 V, dan is de begrensde uitgangsspanning 4,5 V. Raadpleeg het gegevensblad voor het uitgangsspanningsbereik bij jouw voedingsspanning en belasting.

## Wat neemt het ideale model mee?

De rekenhulp gaat uit van ideale terugkoppeling via weerstanden en gebruikt de uitgangsgrenzen die je instelt. De benodigde terugkoppelweerstand wordt exact uit de gewenste versterking berekend en pas voor weergave afgerond. Kies je een standaardweerstand die in de buurt ligt? Voer die dan in bij **Versterking met terugkoppeling** om het resultaat te controleren. Controleer voor de echte opamp afzonderlijk het common-mode-ingangsbereik, de offset, de bandbreedte, de maximale stijgsnelheid en de uitgangsstroom.
