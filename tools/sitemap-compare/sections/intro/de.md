## Änderungen in deiner Sitemap prüfen

Vergleiche XML-Sitemaps vor und nach einem Relaunch, einer CMS-Migration oder einer Änderung am Sitemap-Generator. So findest du neue URLs, Seiten, die nicht mehr aufgeführt sind, und Adressen, die in einer der Dateien mehrfach vorkommen. Der Vergleich nutzt die Dateien oder das XML, die du im Browser bereitstellst.

## Alte und neue Sitemap vergleichen

Füge das ursprüngliche XML unter **Vorher** ein oder wähle dort **XML-Datei öffnen**. Füge die neue Version unter **Nachher** hinzu und wähle dann **Sitemaps vergleichen**. Mit **Beispiel laden** siehst du, wie der Vergleich eine neue Kategorie, eine entfernte alte Seite und eine doppelt aufgeführte URL anzeigt.

Vergleiche bei großen Websites zwei Sitemap-Indizes, um Änderungen an den URLs der verknüpften Sitemaps zu erkennen. Wenn du einzelne Seiten prüfen möchtest, öffne die entsprechende untergeordnete Sitemap aus jeder Version und vergleiche diese beiden Dateien.

## URL-Unterschiede auswerten

Unter **Hinzugefügt** und **Entfernt** findest du URLs, die nur in einer der beiden Versionen vorkommen. **In beiden** enthält URLs, die beide Versionen aufführen. Unter **Duplikate** siehst du, wie oft eine URL in jeder Datei vorkommt. Eine URL kann daher in dieser und in einer weiteren Gruppe erscheinen. Filtere nach einem Teil der URL und übernimm die gefilterte Liste mit **URLs kopieren** in eine Migrationscheckliste oder Tabellenkalkulation.

Der Vergleich liest die Werte aus `<loc>` und vergleicht den gesamten Text nach dem Entfernen von Leerraum am Anfang und Ende. Eine Änderung am Host, an der Abfragezeichenfolge oder am abschließenden Schrägstrich ergibt eine andere URL. Änderungen an `lastmod` oder anderen Feldern wirken sich nicht auf die URL-Gruppen aus. Fehlt eine URL in der neuen Sitemap, prüfe, ob das beabsichtigt ist, und rufe die Seite separat auf.
