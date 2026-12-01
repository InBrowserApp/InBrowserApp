## HTML of een XML-sitemap controleren

Plak het head-gedeelte van de pagina of open een lokaal HTML-bestand om de links naar alternatieve versies te controleren. Voer de URL van de gepubliceerde pagina in als de HTML geen absolute canonieke URL bevat. Kies **XML-sitemap** om `xhtml:link`-tags in een sitemap te controleren. De checker verwerkt de opgegeven broncode in je browser.

## Taalcodes en alternatieve URL’s begrijpen

Gebruik een ondersteunde taalcode, zoals `en`. Voeg zo nodig een code voor het schrift of de regio toe, zoals in `zh-Hans` of `en-GB`. Gebruik `x-default` om een optionele terugvalpagina aan te wijzen. Elke link naar een alternatieve versie heeft een absolute URL nodig. Bij dubbele taalcodes op een pagina kan onduidelijk zijn welke versie bedoeld is.

## Zelfverwijzingen en teruglinks controleren

Een pagina met hreflang hoort een link naar zichzelf te bevatten. Als een alternatieve pagina in de sitemap staat, kan de checker bepalen of die pagina teruglinkt naar de bron. **Teruglink niet gecontroleerd** betekent dat de aangeleverde broncode onvoldoende is om die link te controleren. Geef een sitemap met beide pagina’s op om ze in één controle te vergelijken.

## De resultaten vóór publicatie bekijken

Begin bij de pagina’s met problemen. Corrigeer de HTML of de sitemap en controleer de aangepaste markup opnieuw. Ga na of elke alternatieve URL naar de bedoelde gepubliceerde taalversie verwijst. [Richtlijnen van Google Search Central voor gelokaliseerde versies](https://developers.google.com/search/docs/specialty/international/localized-versions)
