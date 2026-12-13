## Jak przekonwertować PDF na Markdown

Otwórz PDF z tekstem możliwym do zaznaczenia. Konwerter odczytuje strony na urządzeniu i pokazuje źródło Markdown. Sprawdź nagłówki i listy, a następnie skopiuj wynik do notatek lub pobierz plik `.md` w UTF-8. Formatowanie możesz sprawdzić w [podglądzie Markdown](../markdown-previewer/).

## Zachowaj odwołania do stron w notatkach

Włącz numery stron, aby wstawiać przed każdą stroną komentarze takie jak `<!-- page: 3 -->`. Pomagają one znaleźć cytat w oryginale i pozostają ukryte w większości wyrenderowanych widoków Markdown. Wyłącz tę opcję, aby uzyskać ciągłe notatki. Zmienia to podgląd, tekst w schowku i pobrany plik.

## Jakie pliki PDF działają najlepiej?

Najlepiej sprawdzają się jednokolumnowe raporty, materiały i artykuły z warstwą tekstową. Konwerter rozpoznaje prawdopodobne nagłówki według rozmiaru pisma, łączy zawinięte wiersze oraz rozpoznaje proste listy punktowane i numerowane. Znaki Markdown w źródle są zabezpieczane znakami ucieczki, aby dosłowne nawiasy i gwiazdki pozostały czytelne.

Kolumny mogą się przeplatać, komórki tabeli łączyć, a nagłówki i stopki powtarzać. Sprawdź je z oryginałem. Aby uzyskać edytowalne wiersze i kolumny, wypróbuj [wyodrębnianie tabel PDF](../extract-pdf-tables/). Obrazy, wykresy, osadzone pliki i formatowanie wizualne są pomijane.

## Co zrobić, gdy brakuje strony?

Skan może zawierać tylko obraz. Strony bez tekstu głównego możliwego do wyodrębnienia są oznaczane. Najpierw użyj [PDF OCR](../pdf-ocr/), aby dodać warstwę z tekstem do przeszukiwania, a następnie otwórz tutaj wynikowy PDF. Aby uzyskać zwykły tekst bez składni Markdown, użyj [narzędzia do wyodrębniania tekstu z PDF](../pdf-text-extractor/).
