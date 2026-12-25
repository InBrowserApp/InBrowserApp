## Jak utworzyć wykres Gantta z arkusza?

Przygotuj trzy kolumny z nazwą zadania, datą rozpoczęcia i datą zakończenia. Jeśli śledzisz postęp prac, dodaj czwartą kolumnę z procentem wykonania. W obu kolumnach dat ustaw format `YYYY-MM-DD`. Skopiuj wiersze bez nagłówka i wklej je w polu **Zadania**. Możesz też wpisać wiersze ręcznie, oddzielając pola przecinkami. Jeśli nazwa zadania zawiera przecinek, ujmij ją w podwójny cudzysłów.

Na przykład wiersz `Projekt graficzny,2026-05-06,2026-05-12,80` tworzy pasek o długości siedmiu dni z zaznaczonym postępem 80%. W przykładowym planie programowanie zaczyna się 9 maja, więc przez cztery dni, od 9 do 12 maja, trwa równolegle z pracą nad projektem graficznym. Publikacja zajmuje jeden dzień, bo obie daty przypadają na 21 maja.

## Jak czytać harmonogram?

Każdy wiersz to jedno zadanie. Czas płynie od lewej do prawej. Pasek obejmuje cały zaplanowany okres, w tym pierwszy i ostatni dzień. Ciemniejszy fragment oznacza wykonaną część pracy. Jeśli nie znasz stopnia zaawansowania, zostaw pole puste. Dla zadania, które jeszcze się nie rozpoczęło, wpisz 0.

Zadania zachowują kolejność, w jakiej je wpiszesz. Harmonogram obejmuje weekendy i święta. Dni robocze możesz policzyć osobno w [kalkulatorze dni roboczych](/tools/business-days-calculator/). Zmiana daty dotyczy tylko danego wiersza. Jeśli zadania zależą od siebie, wypróbuj wykres Gantta w [podglądzie Mermaid](/tools/mermaid-previewer/).

## Jak udostępnić plan projektu?

Do prezentacji pobierz plik PNG albo skopiuj obraz i wklej go do raportu. SVG zachowuje ostrość przy zmianie rozmiaru do druku. Oba formaty uwzględniają tytuł, nazwy zadań i daty. Przed udostępnieniem sprawdź, czy wykres nie zawiera poufnych informacji. Wykres powstaje lokalnie w przeglądarce.

Większy projekt podziel na etapy liczące do 50 zadań i trwające do 366 dni kalendarzowych każdy. Wiersze możesz przygotować w [edytorze CSV](/tools/csv-editor/).
