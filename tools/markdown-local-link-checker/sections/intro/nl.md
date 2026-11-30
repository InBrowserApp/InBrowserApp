## Markdown-links in een map controleren

Kies de repositorymap of documentatiemap met je Markdown-bestanden en de gekoppelde bestanden. De tool controleert Markdown-links en afbeeldingen, waaronder referentielinks en links naar koppen in hetzelfde bestand. Open bij elk probleem het vermelde bronbestand om de link te vinden en te herstellen. De tool leest de gekozen bestanden in je browser.

## Hoe relatieve paden en links naar koppen werken

Een link als `../images/logo.png` wordt geïnterpreteerd vanuit het Markdown-bestand waarin de link staat. Een pad dat met / begint, wordt geïnterpreteerd vanuit de gekozen map volgens de regels van GitHub voor repositorylinks. Als het linkdoel een Markdown-bestand is, controleert de tool de kopankers in GitHub-stijl, inclusief de achtervoegsels voor herhaalde koppen. Externe URL's worden overgeslagen. Bij andere bestanden controleert de tool of het bestand bestaat.

## Gebroken Markdown-links herstellen

Controleer de spelling en het gebruik van hoofdletters in bestands- en mapnamen. Gebruik `%20` voor een spatie in een linkdoel. Ontbreekt een kop, vergelijk dan het fragment na `#` met de kop in het Markdown-doelbestand. Verwijst een link naar iets buiten de gekozen map, selecteer dan de hoofdmap van het project waarin het doel wel staat en controleer opnieuw.
