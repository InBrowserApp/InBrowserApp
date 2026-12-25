## Jak wyodrębnić linki z PDF

Wybierz PDF, aby zobaczyć adresy za klikalnym tekstem i obrazami. Szukaj domeny lub części ścieżki, aby zawęzić listę. Skopiuj jeden URL, wszystkie wyniki po jednym adresie na wiersz albo pobierz adresy i numery stron jako CSV. Kopiowanie i eksport obejmują także wyniki poza widocznymi wierszami.

Raport może na przykład łączyć słowa „Przeczytaj badanie” na stronach 2 i 7 z `https://example.org/study`. Narzędzie wyświetla adres raz z oboma numerami stron. Strony są liczone od 1 w kolejności pliku, łącznie z okładką. Drukowane numery mogą się różnić.

## Które linki pojawiają się na liście?

Narzędzie odczytuje adresy docelowe HTTP i HTTPS z adnotacji linków PDF. Czytnik PDF może normalizować adresy, np. dodając końcowy ukośnik do domeny. Różne ciągi zapytań i fragmenty, takie jak `#results`, pozostają osobne. Wewnętrzne skoki do stron, zakładki, linki e-mail i numery telefonów są pomijane.

Niektóre przeglądarki automatycznie czynią wydrukowane adresy klikalnymi. Jeśli PDF zawiera tylko tekst, użyj [wyodrębniania tekstu PDF](../pdf-text-extractor/), a potem [wyodrębniania adresów URL z tekstu](../url-extractor/). Skan bez warstwy tekstowej może najpierw wymagać [OCR PDF](../pdf-ocr/).

## Sprawdź adresy przed udostępnieniem

Porównaj adresy z widocznymi etykietami przed publikacją broszury lub wysłaniem raportu. PDF pozostaje w przeglądarce. Narzędzie pokazuje linki jako tekst, nie otwiera ich ani nie sprawdza działania. Sprawdź nieznane domeny i usuń prywatne tokeny dostępu z udostępnianej listy.
