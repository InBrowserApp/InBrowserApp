## Elemente mit CSS Flexbox zentrieren

Wähle das zentrierte Beispiel und kopiere das CSS. Weise dem Elternelement die Klasse `.container` zu oder ersetze den Selektor durch deinen eigenen. Seine direkten Kinder werden zu Flex-Elementen. Um ein Anmeldeformular vertikal zu zentrieren, gib dem Elternelement zusätzliche Höhe, zum Beispiel `min-height: 100dvh` für den ganzen Bildschirm.

Bei `flex-direction: row` in horizontaler Schreibrichtung verteilt `justify-content` den Platz horizontal und `align-items` positioniert Elemente vertikal. Bei `column` tauschen die Achsen. Der Anfang einer Zeile folgt der Textrichtung des Dokuments. Das Umkehren einer Zeile ändert die visuelle Reihenfolge, die Tastaturnavigation bleibt aber in Dokumentreihenfolge.

## Eine Werkzeugleiste verteilen oder Tags umbrechen

Bei einer Werkzeugleiste mit zwei Gruppen schiebt `space-between` sie bei verfügbarem Platz an gegenüberliegende Enden. Ein `gap` von 12px hält mindestens 12 Pixel Abstand zwischen benachbarten Elementen. Es fügt keinen Innenabstand um den Container hinzu. Wenn die Kinder den gesamten Platz ausfüllen, hat eine Änderung von `justify-content` möglicherweise keine sichtbare Wirkung.

Probiere das Umbruchbeispiel und ändere die Anzahl der Elemente. Mit `flex-wrap: wrap` wechseln Elemente in eine neue Zeile, wenn sie nicht mehr passen. Mit `align-content` positionierst du die Zeilen als Gruppe, wenn quer zu den Zeilen zusätzlicher Platz vorhanden ist. Bei `nowrap` hat es keine Wirkung.

Jede Flex-Zeile verteilt Platz unabhängig. Wenn Karten über mehrere Zeilen hinweg in Spalten ausgerichtet sein müssen, probiere den [CSS-Grid-Generator](/de/tools/css-grid-generator/).
