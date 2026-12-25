## Wie erstelle ich einen E-Mail-Link?

Gib eine Empfängeradresse wie `hello@example.com` ein. Mit einem Betreff oder einer Nachricht als Klartext kannst du einen Entwurf vorbereiten. Trenne mehrere Adressen durch Kommas. Für eine wiederverwendbare Vorlage kannst du das Empfängerfeld leer lassen.

- Den **Mailto-Link** fügst du in das URL-Feld eines Website-Editors, einer Schaltfläche oder einer Signatur ein. `mailto:hello@example.com?subject=Status%20meiner%20Bestellung` trägt beispielsweise die Adresse und den Betreff „Status meiner Bestellung“ ein.
- Den **HTML-Code** fügst du in den Quelltext der Seite ein. Wähle einen sichtbaren Linktext wie „Frage zu einer Bestellung“. Dieser Text erscheint nur auf der Seite.

## Leerzeichen, Sonderzeichen und Zeilenumbrüche

In einer Mailto-URL wird ein Leerzeichen zu `%20`, ein Pluszeichen zu `%2B` und ein Zeilenumbruch zu `%0D%0A`. Gib den Originaltext einmal ein. So wird `A & B` zu `A%20%26%20B`. Im HTML-Code trennt `&amp;` die Felder, damit der Browser die URL richtig liest. Mit dem [URL-Komponenten-Encoder/Decoder](/de/tools/url-component-encoder-decoder/) kannst du einen einzelnen kodierten Wert prüfen.

## Was passiert beim Öffnen des Links?

Ein eingerichtetes E-Mail-Programm kann einen bearbeitbaren Entwurf öffnen. Wer ihn öffnet, prüft ihn und entscheidet selbst über den Versand. Manche Programme ignorieren Cc oder Bcc, kürzen lange Entwürfe oder benötigen eine Standard-App für E-Mails. Halte den Text kurz und teste den Link auf den vorgesehenen Geräten. Über einen normalen Mailto-Link lassen sich keine Dateien anhängen.

Im Link sind alle Felder sichtbar, auch Bcc. Lass private Adressen und vertrauliche Angaben aus öffentlichen Links heraus. Das Tool akzeptiert gängige ASCII-E-Mail-Adressen ohne Anzeigenamen. Der [E-Mail-Validator](/de/tools/email-validator/) prüft den Aufbau einer Adresse, kann aber nicht bestätigen, ob das Postfach existiert.
