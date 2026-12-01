## HTML oder eine XML-Sitemap prüfen

Fügen Sie den HTML-Head der Seite ein oder öffnen Sie eine lokale HTML-Datei, um die Links zu Alternativseiten zu prüfen. Geben Sie die veröffentlichte Seiten-URL an, wenn im HTML keine absolute kanonische URL steht. Wählen Sie **XML-Sitemap**, um `xhtml:link`-Annotationen in einer Sitemap zu prüfen. Die Prüfung verwendet den bereitgestellten Quelltext in Ihrem Browser.

## Sprachcodes und alternative URLs prüfen

Verwenden Sie eine unterstützte Sprache wie `en` und bei Bedarf einen Schrift- oder Regionscode wie in `zh-Hans` oder `en-GB`. Mit `x-default` können Sie eine Ausweichseite angeben. Jeder Link zu einer Alternativseite braucht eine absolute URL. Wenn derselbe Sprachcode auf einer Seite mehrfach vorkommt, kann unklar sein, welche Alternative gemeint ist.

## Selbstverweise und Rückverweise kontrollieren

Eine Seite mit hreflang-Angaben sollte auch auf sich selbst verweisen. Wenn die Sitemap eine Alternativseite enthält, kann das Werkzeug prüfen, ob diese auf die Ausgangsseite zurückverweist. **Rückverweis nicht geprüft** bedeutet, dass der bereitgestellte Quelltext für die Prüfung dieses Links nicht ausreicht. Verwenden Sie eine Sitemap mit Einträgen für beide Seiten, um die Rückverweise in einem Durchgang zu prüfen.

## Ergebnisse vor der Veröffentlichung durchsehen

Beginnen Sie mit den Seiten, für die Probleme angezeigt werden. Korrigieren Sie das HTML oder die Sitemap und prüfen Sie den aktualisierten Quelltext erneut. Vergewissern Sie sich, dass jede alternative URL auf die gewünschte veröffentlichte Sprachversion verweist. [Google Search Central zu lokalisierten Seitenversionen](https://developers.google.com/search/docs/specialty/international/localized-versions)
