## Jak analizować nagłówki buforowania HTTP

Skopiuj nagłówki odpowiedzi dla wybranego żądania z karty Sieć w narzędziach deweloperskich przeglądarki. Możesz też użyć wyniku polecenia `curl -I`, jeśli adres obsługuje żądania HEAD i GET w ten sam sposób. Wklej po jednym nagłówku w wierszu. Wiersz z kodem stanu HTTP jest opcjonalny. Jeśli tekst zawiera kilka kolejnych odpowiedzi HTTP, analizator użyje ostatniej. Tekst jest przetwarzany w przeglądarce.

## Porównaj czas ważności w pamięci podręcznej przeglądarki i CDN

Przy `Cache-Control: public, max-age=300, s-maxage=3600` odpowiedź pozostaje świeża w pamięci podręcznej przeglądarki przez pięć minut. We współdzielonej pamięci podręcznej, np. w CDN lub serwerze proxy, odpowiedź pozostaje świeża przez godzinę, ponieważ pierwszeństwo ma tam `s-maxage`. Gdy żadna z tych dyrektyw nie ma zastosowania, analizator korzysta z różnicy między `Expires` a `Date`, o ile obie wartości są dostępne.

Czas ważności liczy się od utworzenia odpowiedzi na serwerze źródłowym. Zanim odpowiedź do Ciebie dotrze, część tego czasu może już upłynąć. Nagłówek `Age` podaje wiek odpowiedzi zgłoszony przez wcześniejszą pamięć podręczną. Nagłówki określają zasady buforowania. Aby ustalić, czy odpowiedź faktycznie pochodziła z pamięci podręcznej, sprawdź nagłówki odpowiedzi lub logi swojego CDN. Na przechowywanie odpowiedzi mogą też wpływać metoda żądania, kod stanu odpowiedzi, autoryzacja i konfiguracja CDN.

## Przechowywanie i ponowna walidacja odpowiedzi

`no-store` nakazuje pamięciom podręcznym pomijać zapisywanie odpowiedzi. `private` pozwala przechowywać odpowiedź w pamięci podręcznej danego użytkownika. `no-cache` wymaga sprawdzenia odpowiedzi przed jej ponownym użyciem. W tym celu mechanizm buforowania może wykonać żądanie warunkowe z użyciem `ETag` lub `Last-Modified`. Jeśli zawartość się nie zmieniła, serwer może zwrócić `304 Not Modified`. Jeśli dyrektywa `private` lub `no-cache` wymienia nazwy pól w cudzysłowie, mechanizmy buforowania obsługujące ten zapis mogą pominąć wskazane pola. Analizator opisuje odpowiedź z uwzględnieniem wszystkich pól.

`Vary` wskazuje, które nagłówki żądania odróżniają poszczególne warianty odpowiedzi. Przykładowo `Vary: Accept-Encoding` rozdziela odpowiedzi według kodowań akceptowanych przez klienta. `Vary: *` uniemożliwia przypisanie zapisanej odpowiedzi do kolejnego żądania na podstawie wartości nagłówków. Zobacz [przewodnik MDN po buforowaniu HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) i [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
