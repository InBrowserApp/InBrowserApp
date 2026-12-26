## Jak przekonwertować historię ChatGPT na Markdown

Poproś o eksport danych w ChatGPT w sekcji **Ustawienia → Kontrola danych → Eksportuj dane**. Gdy archiwum będzie gotowe, pobierz je z wiadomości e-mail. Otwórz tutaj plik ZIP albo rozpakuj go i wybierz `conversations.json`. Jeśli eksport jest podzielony na pliki takie jak `conversations-000.json` i `conversations-001.json`, wybierz pliki JSON razem.

Wyszukaj rozmowę po tytule. Skopiuj jej Markdown lub zapisz pojedynczy plik **.md**. Pobierany ZIP zawiera **wszystkie możliwe do odczytania rozmowy** z otwartych plików, także podczas wyszukiwania. Nazwa każdej notatki zawiera numer, dzięki któremu rozmowy o tym samym tytule pozostają oddzielne.

## Zawartość notatek

Każda notatka zaczyna się tytułem rozmowy, po którym następują nagłówki dla Twoich wiadomości i odpowiedzi ChatGPT. Listy Markdown, linki i wydzielone bloki kodu w treści wiadomości są zachowywane. Podgląd pokazuje zwykły tekst, więc linki i osadzone obrazy nie są tu ładowane. Przed otwarciem notatki w innej aplikacji lub jej udostępnieniem sprawdź poufne treści i linki zewnętrzne.

Edycja pytania lub ponowne wygenerowanie odpowiedzi może utworzyć wiele gałęzi. Na przykład gdy poprosisz o dwie wersje planu podróży, notatka podąża za gałęzią wybraną w chwili eksportu i nie łączy obu wersji. Jeśli aktywnej wiadomości brakuje, konwerter akceptuje jedną jednoznaczną ścieżkę. Przerwane łańcuchy, niejednoznaczne rozmowy i rozmowy bez widocznego tekstu są liczone jako pominięte.

## Ograniczenia eksportu

Konwerter odczytuje tekst użytkownika i asystenta. Pomija ukryte wiadomości, wywołania narzędzi, załączniki i dane obrazów. Niektóre znaczniki cytowań ChatGPT mogą pozostać jako tekst. Zachowaj oryginalne archiwum, jeśli potrzebujesz plików lub alternatywnych odpowiedzi.

Każdy plik JSON może mieć do 64 MiB, a partia do 256 MiB plików JSON z rozmowami i 10 000 rozmów. Jeśli ZIP zawiera inny plik ZIP, użyj najpierw [przeglądarki archiwów](../archive-viewer/), aby znaleźć pliki rozmów. Aby wydrukować zapisaną notatkę, otwórz ją w [konwerterze Markdown do PDF](../markdown-to-pdf-converter/).
