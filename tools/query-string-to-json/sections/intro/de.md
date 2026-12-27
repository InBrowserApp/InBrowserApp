## URL-Parameter in JSON umwandeln

Füge einen Query-String, einen als `application/x-www-form-urlencoded` kodierten Formularinhalt oder eine vollständige HTTP- oder HTTPS-URL ein. Das Ergebnis wird während der Eingabe aktualisiert. Nur die Abfrage wird umgewandelt. Die Seitenadresse und ein Fragment nach `#` bleiben außen vor. Die Umwandlung erfolgt im Browser, ohne die URL zu öffnen oder Daten hochzuladen.

Zum Beispiel wird `?q=C%2B%2B+guide&tag=web&tag=api&page=02` zu `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Das ist hilfreich, um eine API-Anfrage nachzustellen oder einen Filter mit mehreren Werten zu prüfen.

- Ein Pluszeichen steht für ein Leerzeichen. Verwende `%2B` für ein wörtliches Pluszeichen, `%26` für ein kaufmännisches Und innerhalb eines Werts und `%23` für ein Rautezeichen. Werte werden einmal mit UTF-8 dekodiert.
- Ein Schlüssel ohne Wert, etwa `flag` oder `flag=`, ergibt eine leere Zeichenfolge. Zahlen und Wahrheitswerte bleiben Text, sodass IDs wie `007` ihre führenden Nullen behalten.
- Wiederholte Schlüssel bilden Arrays in der Reihenfolge ihrer Werte. Klammern und Punkte gehören zum Schlüssel. So ergibt `item[]=a&item[]=b` beispielsweise `{"item[]":["a","b"]}`.

## JSON zurück in einen Query-String umwandeln

Mit „Richtung wechseln“ gelangt das Ergebnis ins Eingabefeld; alternativ wechsle die Richtung vor dem Einfügen von JSON. Gib ein flaches Objekt wie `{"active":true,"id":[7,8]}` ein. Das Ergebnis ist `active=true&id=7&id=8` ohne vorangestelltes Fragezeichen. Verbinde es mit dem [URL-Builder](../url-parser-builder/) mit einer Seitenadresse.

Arrays werden zu wiederholten Parametern. Verschachtelte Objekte, Nullwerte und leere Arrays haben keine einheitliche Standarddarstellung in Formularen. Wähle vor der Umwandlung das Format, das deine API erwartet. Für eine in einen Parameter eingebettete JSON-Zeichenfolge verwende stattdessen den [URL-Komponenten-Encoder](../url-component-encoder-decoder/).

## Was ändert sich bei einer Rückumwandlung?

Ein einzelner Wert wird zu einer Zeichenfolge, auch wenn er ursprünglich eine Zahl oder ein Array mit einem Element war. Werte mit demselben Schlüssel werden gruppiert und Leerzeichen als `+` geschrieben. Schreibweise und Reihenfolge der Parameter können sich ändern. Bewahre die ursprüngliche URL auf, wenn ein Dienst eine genaue Übereinstimmung verlangt, etwa bei einem signierten Download-Link.
