## Hvor stort sikkerhetslager trenger du?

Sikkerhetslager er ekstra lager av én vare i tilfelle etterspørselen øker eller leveringen tar lengre tid. Bruk samme enheter og tidsgrunnlag for etterspørsel og ledetid, for eksempel kalenderdager. Ta med dager uten etterspørsel. Salg under lagerbrudd kan undervurdere den faktiske etterspørselen.

## Metoden med maksimum og gjennomsnitt

Trekk forventet etterspørsel i ledetiden fra mengden som trengs hvis maksimal daglig etterspørsel varer gjennom hele den lengste ledetiden.

`Sikkerhetslager = maksimal daglig etterspørsel × maksimal ledetid − gjennomsnittlig daglig etterspørsel × gjennomsnittlig ledetid`

Eksempel: En butikk selger i gjennomsnitt 40 enheter per dag, med en topp på 60. Leveranser tar i gjennomsnitt 9 dager og høyst 12 dager. Reserven er `60 × 12 − 40 × 9 = 360` enheter. Med 360 enheter forventet etterspørsel blir bestillingspunktet 720. Metoden kan overvurdere bufferen dersom toppene sjelden sammenfaller. Den garanterer ikke et servicenivå.

## Sikkerhetslager etter servicenivå

Et syklusservicenivå på 95 % sikter mot omtrent 95 av 100 påfyllingssykluser uten lagerbrudd. Fyllingsgraden måler derimot andelen enheter som leveres umiddelbart. Kalkulatoren bruker en ensidig normaltilnærming.

`Sikkerhetslager = z × √(L × σD² + D² × σL²)`

`D` er gjennomsnittlig daglig etterspørsel og `L` er gjennomsnittlig ledetid i dager. Bruk [standardavvikskalkulatoren](../standard-deviation-percentile-calculator/) på daglig etterspørsel for `σD` og på leveringstider for `σL`. Med fast ledetid på 9 dager, standardavvik for daglig etterspørsel på 8 og et mål på 95 % er reserven omtrent `1.645 × 8 × √9`, rundet opp til 40 enheter.

Modellen forutsetter uavhengig daglig etterspørsel med stabile gjennomsnitt og en ledetid som er uavhengig av etterspørselen. Kontroller resultatet mot faktiske mangler, særlig for sesongvarer eller varer som selges sjelden. Ved kontinuerlig gjennomgang sammenlignes lagerposisjonen med [bestillingspunktet](../reorder-point-calculator/). Bruk [EOQ-kalkulatoren](../eoq-calculator/) for å bestemme bestillingsmengden.
