## Einen Kampagnenlink mit UTM-Parametern erstellen

Fügen Sie die Ziel-URL ein und tragen Sie die Kampagnenwerte ein. Mit **URL kopieren** übernehmen Sie den erzeugten Link in einen Newsletter, eine Anzeige oder einen Social-Media-Beitrag. Wählen Sie **Beispiel verwenden**, um eine URL mit einem vorhandenen Abfrageparameter und einem Fragment auszuprobieren.

## Die passenden Kampagnenparameter auswählen

Google Analytics empfiehlt `utm_source` für die Quelle des Besuchs, `utm_medium` für den Kanal und `utm_campaign` für den Kampagnennamen. Für einen Newsletter können Sie zum Beispiel `newsletter`, `email` und `spring_launch` verwenden. Ergänzen Sie eine Kampagnen-ID oder Quellplattform, wenn Ihre Berichte diese Angaben nutzen. Verwenden Sie `utm_term` für ein bezahltes Keyword und `utm_content`, um Links oder Anzeigenvarianten zu unterscheiden. [Google-Analytics-Hilfe zu Kampagnen-URLs](https://support.google.com/analytics/answer/10917952)

## Vorhandene Abfrageparameter und Fragmente behalten

Wenn Sie ein Feld ausfüllen, ersetzt der Generator den zugehörigen UTM-Parameter. Bei leeren Feldern bleiben vorhandene Parameter erhalten. Endet eine URL zum Beispiel mit `?category=shoes#featured`, bleiben sowohl die Kategorie als auch das Fragment erhalten, wenn der Generator die Kampagnenparameter ergänzt. Leerzeichen und Zeichen außerhalb von ASCII werden in der Ergebnis-URL codiert.

## Kampagnennamen einheitlich schreiben

Analytics kann `Newsletter` und `newsletter` als unterschiedliche Werte ausweisen. Schreiben Sie Ihre Kampagnenwerte in allen Links einheitlich und achten Sie auf Groß- und Kleinschreibung. Um Platzierungen innerhalb einer Kampagne zu vergleichen, behalten Sie den Kampagnennamen bei und verwenden Sie unterschiedliche Inhaltswerte wie `header_button` und `footer_link`.
