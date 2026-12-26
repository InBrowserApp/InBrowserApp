## Akzente von lateinischen Buchstaben entfernen

Füge eine Liste oder einen Absatz ein und kopiere das Ergebnis. Zum Beispiel wird aus `Crème brûlée, São Paulo, Hà Nội` der Text `Creme brulee, Sao Paulo, Ha Noi`. Groß- und Kleinschreibung, Satzzeichen und Zeilenumbrüche bleiben erhalten. Die Umwandlung erfolgt im Browser.

Das kann helfen, Namen in Tabellen abzugleichen oder Suchbegriffe für ein System vorzubereiten, das Akzente ignoriert. Bewahre für die Anzeige die ursprüngliche Schreibweise auf. Unterschiedliche Wörter wie das spanische `año` und `ano` können identisch werden. Prüfe daher Treffer, bevor du Datensätze zusammenführst.

## Warum bleiben manche Buchstaben unverändert?

Buchstaben wie `ø` und `ł` lassen sich in Unicode nicht in einen Grundbuchstaben und einen Akzent zerlegen. Aktiviere die zusätzlichen Ersetzungen, um `Łódź` in `Lodz` und `Straße` in `Strasse` umzuwandeln. Diese Option verwendet die folgenden Näherungen und gegebenenfalls deren Großbuchstaben.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Diese Ersetzungen garantieren keine ASCII-Ausgabe. Andere Schriftsysteme und Emoji bleiben unverändert. Für eine kleingeschriebene URL-Komponente mit Trennzeichen verwende den [Slug-Generator](../slug-generator/).

## Warum zwei gleiche Akzente unterschiedlich gespeichert sein können

Der Buchstabe `é` kann ein einzelnes Zeichen oder ein `e` mit einem nachfolgenden kombinierenden Akut sein. Das Tool verwendet die kanonische Unicode-Zerlegung, um Akzente von lateinischen Buchstaben zu trennen und die Zeichen in beiden Schreibweisen zu entfernen. Um die Codepunkte zu vergleichen, ohne Akzente zu verlieren, verwende den [Unicode-Normalisierer](../unicode-normalizer/).
