## Utwórz link do kampanii z parametrami UTM

Wklej docelowy adres URL i uzupełnij pola kampanii. Wybierz **Kopiuj URL**, aby dodać gotowy link do newslettera, reklamy lub posta w mediach społecznościowych. Wybierz **Użyj przykładu**, aby zobaczyć adres URL, który już zawiera parametr zapytania i fragment.

## Wybierz parametry kampanii

Google Analytics zaleca użycie `utm_source` do określenia źródła wizyty, `utm_medium` do określenia medium marketingowego i `utm_campaign` do podania nazwy kampanii. W przypadku newslettera możesz użyć wartości `newsletter`, `email` i `spring_launch`. Jeśli korzystasz z nich w raportach, dodaj identyfikator kampanii lub platformę źródłową. Użyj `utm_term` dla płatnego słowa kluczowego, a `utm_content` do rozróżniania linków lub wariantów kreacji. [Wskazówki Google Analytics dotyczące adresów URL kampanii](https://support.google.com/analytics/answer/10917952)

## Zachowaj istniejące parametry zapytania i fragmenty

Generator zastępuje tag UTM, gdy wypełnisz odpowiadające mu pole. Puste pola pozostawiają dotychczasowe tagi. Na przykład adres kończący się na `?category=shoes#featured` zachowa kategorię i fragment, gdy generator doda tagi kampanii. Spacje i znaki spoza ASCII zostaną zakodowane w wynikowym adresie URL.

## Stosuj spójne nazwy kampanii

Analytics może raportować `Newsletter` i `newsletter` jako osobne wartości. We wszystkich linkach stosuj tę samą pisownię i wielkość liter. Aby porównać miejsca umieszczenia linków w tej samej kampanii, zachowaj jej nazwę i zmieniaj wartość pola treści. Możesz użyć na przykład `header_button` i `footer_link`.
