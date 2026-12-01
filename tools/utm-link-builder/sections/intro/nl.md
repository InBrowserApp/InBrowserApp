## Een campagnelink met UTM-tags maken

Plak de bestemmings-URL en vul de campagnegegevens in. Kies **URL kopiëren** om de link toe te voegen aan een nieuwsbrief, advertentie of bericht op sociale media. Kies **Voorbeeld openen** om te zien wat er gebeurt met een bestaande queryparameter en een paginafragment.

## Campagneparameters kiezen

Google Analytics raadt aan om `utm_source` te gebruiken voor de herkomst van het bezoek, `utm_medium` voor het kanaal en `utm_campaign` voor de campagnenaam. Voor een nieuwsbrief kun je bijvoorbeeld `newsletter`, `email` en `spring_launch` gebruiken. Voeg een campagne-ID of bronplatform toe als je rapportage die gebruikt. Gebruik `utm_term` voor een betaald zoekwoord en `utm_content` om links of advertentievarianten van elkaar te onderscheiden. [Richtlijnen van Google Analytics voor campagne-URL’s](https://support.google.com/analytics/answer/10917952)

## Bestaande queryparameters en fragmenten behouden

Als je een veld invult, vervangt de generator de bijbehorende UTM-tag. Laat je het veld leeg, dan blijft een bestaande tag behouden. Een URL die eindigt op `?category=shoes#featured` behoudt bijvoorbeeld de categorie en het fragment wanneer je campagnetags toevoegt. Spaties en tekens buiten ASCII in de waarden worden gecodeerd in het resultaat.

## Campagnenamen consistent houden

Analytics kan `Newsletter` en `newsletter` als aparte waarden rapporteren. Gebruik daarom in alle links dezelfde spelling en hoofdletters. Gebruik voor verschillende plaatsingen binnen één campagne dezelfde campagnenaam en varieer de waarde in het veld Content, bijvoorbeeld met `header_button` en `footer_link`.
