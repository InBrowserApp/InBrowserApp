## Alle uitvoer in een Jupyter-notebook wissen

Kies een UTF-8-`.ipynb`-bestand in notebookformaat 4. Download de opgeschoonde kopie en open die in JupyterLab of VS Code. Het originele bestand blijft ongewijzigd. Je kunt de kopie ook bekijken in de [notebookviewer](../notebook-viewer/).

Als een cel bijvoorbeeld een logboek en een grafiek toont, verdwijnen beide uitvoerresultaten. De code die ze maakte blijft staan. Voer de cel opnieuw uit in een geschikte omgeving om de resultaten opnieuw te maken. Grote ingesloten grafieken wissen kan het notebook kleiner maken en codewijzigingen in Git makkelijker te beoordelen maken.

## Wat verandert er in het bestand?

Elke codecel krijgt een lege `outputs`-lijst en een `execution_count` met waarde null. Zo worden opgeslagen resultaten, inclusief fouttracebacks, ook in ingeklapte cellen gewist. De tool verwijdert ook `metadata.widgets` uit het notebook, zodat opgeslagen interactieve widgetgegevens niet meegaan met de kopie.

Celvolgorde, ID's, brontekst, bijlagen en andere metadata blijven intact. Controleer deze op geheimen en persoonsgegevens voordat je deelt. Uitvoer wissen verwijdert de Git-geschiedenis niet. Heb je een rapport met zichtbare grafieken nodig, [exporteer dan het originele notebook naar PDF](../ipynb-to-pdf-converter/).
