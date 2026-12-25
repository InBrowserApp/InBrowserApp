## Wie füge ich einer Discord-Nachricht einen Zeitstempel hinzu?

Wähle die Zeitzone des Ereignisses und gib Datum und Uhrzeit dort ein. Kopiere einen Tag und füge ihn ohne Backticks direkt in deine Nachricht ein. Die Vorschau verwendet die Zeitzone deines Geräts. Discord zeigt denselben Zeitpunkt in der Zeitzone und Sprache jeder lesenden Person an; das Datum kann daher um einen Tag abweichen.

## Welches Discord-Zeitformat soll ich verwenden?

Kombiniere für eine Ereignisankündigung das vollständige Datum und die Uhrzeit mit einem Countdown. Zum Beispiel beziehen sich `<t:1767225600:F>` und `<t:1767225600:R>` beide auf den 1. Januar 2026 um 00:00 UTC. Das erste zeigt Wochentag, Datum und Uhrzeit. Das zweite verändert sich bis zum Ereignis und zeigt danach die verstrichene Zeit.

Bei den [Discord-Zeitstempelformaten](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) ist die Groß- und Kleinschreibung wichtig. Verwende `t` oder `T` für die Uhrzeit, `d` oder `D` für ein Datum, `f` oder `F` für Datum mit Monatsnamen und Uhrzeit und `s` oder `S` für ein numerisches Datum mit Uhrzeit. Die Vorschau nähert Discords Formulierungen und Rundungen an.

## Warum sieht die Uhrzeit falsch aus?

Discord verwendet ganze Unix-Sekunden. Beim Einfügen von Millisekunden kommen drei zusätzliche Ziffern hinzu. Prüfe eine vorhandene Zahl mit dem [Unix-Zeitstempel-Umrechner](/de/tools/unix-timestamp-converter/). Am Tag der Rückstellung kann dieselbe Ortszeit zweimal vorkommen. Wähle vor dem Kopieren den gewünschten UTC-Versatz. Mit dem [Meeting-Zeitplaner](/de/tools/meeting-time-planner/) findest du eine passende Zeit für mehrere Städte.
