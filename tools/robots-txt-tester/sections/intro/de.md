## Kann Googlebot diese URL crawlen?

Füge die Regeln aus der `/robots.txt` der Website ein, gib eine vollständige URL oder einen Pfad wie `/shop/item` ein und wähle einen Crawler-Namen. Das Ergebnis wird während der Eingabe aktualisiert. Die Zeilennummer zeigt, welche Regel die Entscheidung bestimmt. Eine neue Datei kannst du mit dem [robots.txt-Generator](../robots-txt-generator/) erstellen.

Der Tester wendet die angegebenen Regeln auf Pfad und Abfragezeichenfolge an. Fragmente wie `#reviews` werden ignoriert. Er kontaktiert die Website nicht, prüft keine HTTP-Antworten und verifiziert nicht, ob die Datei zu diesem Host gehört. Im tatsächlichen Einsatz müssen Schema, Host und Port übereinstimmen.

## Welche Regel gilt?

Der Tester fasst Gruppen mit demselben User-Agent-Token zusammen, ohne Groß- und Kleinschreibung zu beachten. Er verwendet die `*`-Gruppe nur, wenn keine genaue Gruppe vorhanden ist. Teste ein Produkt-Token wie `Googlebot` oder `Bingbot`, nicht die vollständige User-Agent-Zeichenfolge eines Browsers. Einzelne Crawler können Aliase oder andere Ersatzgruppen verwenden.

Bei Pfaden wird zwischen Groß- und Kleinschreibung unterschieden. Das längste passende Muster gewinnt; bei Gleichstand gewinnt `Allow`. Beispielsweise blockiert `Disallow: /shop/` den Pfad `/shop/item`, während `Allow: /shop/public/` einem Crawler den Zugriff auf `/shop/public/catalog` erlaubt. Ein leeres `Disallow:` schränkt nicht ein.

Ein Sternchen steht für null oder mehr Zeichen. Ein Dollarzeichen am Ende verankert das Ende. Daher blockiert `Disallow: /*.pdf$` zwar `/guide.pdf`, passt aber nicht auf `/guide.pdf?v=2`. Der Tester akzeptiert bis zu 500 KiB und wertet `User-agent`, `Allow` und `Disallow` aus. Andere Felder wie `Sitemap` bestimmen den Crawling-Zugriff nicht.

## Kann eine blockierte Seite trotzdem in der Suche erscheinen?

Ja. Suchmaschinen können ihre URL über Links finden. Ein durch robots.txt blockierter Crawler kann die `noindex`-Anweisung einer Seite normalerweise nicht lesen. Schütze private Inhalte durch Authentifizierung. Weitere Informationen zu den Regeln findest du in [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) und in [Googles Beispielen](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
