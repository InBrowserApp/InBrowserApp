## Porównaj dwa pliki językowe JSON

Wklej oryginalny tekst w polu źródła, a przetłumaczony w polu tłumaczenia albo otwórz dwa pliki JSON w UTF-8. Na małych ekranach źródło jest pierwsze. Raport aktualizuje się podczas edycji. Wybierz kategorię, aby zawęzić listę, a następnie skopiuj wszystkie pasujące wyniki, także te poza widocznymi wierszami. Oba pliki pozostają w przeglądarce.

## Znajdź brakujące klucze tłumaczenia

Jeśli źródło zawiera `{"menu":{"save":"Save"}}`, a tłumaczenie zawiera `{"menu":{}}`, brakująca ścieżka to `$["menu"]["save"]`. Klucz o nazwie `menu.save` jest pokazany jako `$["menu.save"]`. Wielkość liter ma znaczenie. Indeksy tablic zaczynają się od zera. Jeśli brakuje całej grupy, raport wymienia ją raz.

Nadmiarowy klucz występuje tylko w tłumaczeniu. Puste tłumaczenie to pusty ciąg lub ciąg zawierający tylko białe znaki tam, gdzie źródło zawiera tekst. Zastąpienie ciągu liczbą, obiektem, tablicą lub `null` zmienia jego typ. Przed porównaniem trzeba poprawić powtórzone klucze w tym samym obiekcie.

## Sprawdź symbole zastępcze w przetłumaczonych komunikatach

Zmiana `Hello, {{name}}!` na `Bonjour, {{nom}} !` zmienia również zmienną, której szuka aplikacja. Narzędzie porównuje proste znaczniki, takie jak `{{name}}`, `{count}` i `{0}`. Znaczniki mogą zmieniać pozycję, ale ich nazwy, rodzaj nawiasów klamrowych i liczba wystąpień muszą być zgodne.

Zwykłe zmiany sformułowań są pomijane. Gramatykę, reguły liczby mnogiej i złożone komunikaty ICU sprawdź osobno. Do pełnego porównania wartości użyj [porównania ścieżek JSON](/pl/tools/json-diff-path/). Do dwujęzycznych plików tłumaczeń użyj [narzędzia do sprawdzania tłumaczeń XLIFF / PO](/pl/tools/xliff-po-translation-checker/).
