## Jak przekonwertować eksport z DeepSeek na Markdown?

Otwórz archiwum ZIP z eksportu danych DeepSeek. Możesz też otwierać pojedyncze pliki JSON. W nowszych archiwach wybierz rozmowę w folderze `chat_sessions`. Plik `chat_session_index.json` zawiera listę rozmów bez treści wiadomości. W starszych eksportach wybierz `conversations.json`.

Wyszukaj rozmowę po tytule i wybierz ją, aby zobaczyć podgląd Markdown w postaci zwykłego tekstu. Skopiuj tekst lub zapisz pojedynczy plik **.md**. Przycisk pobierania ZIP obejmuje **wszystkie czytelne rozmowy**, nawet podczas wyszukiwania. Numeracja plików pozwala odróżnić notatki o tych samych tytułach.

## Które odpowiedzi trafiają do notatki?

Notatkę otwiera tytuł rozmowy, a po nim pojawiają się nagłówki dla Twoich pytań i odpowiedzi DeepSeek. Listy i znaczniki bloków kodu pozostają bez zmian. Konwerter pomija bloki rozumowania, wyniki wyszukiwania w sieci, wywołania narzędzi i załączniki.

Jeśli prosisz o dwie wersje planu podróży, do notatki trafia tylko gałąź wybrana w eksporcie. Konwerter śledzi odwołania do wiadomości nadrzędnych, zaczynając od `current_message_id` lub `current_node`. Gdy brakuje wskazania, musi istnieć tylko jedna możliwa ścieżka. Konwerter pomija niejednoznaczne lub przerwane ciągi wiadomości oraz rozmowy bez czytelnego tekstu. Zachowaj oryginalne archiwum, aby mieć dostęp do innych wersji odpowiedzi i plików.

## Limity i prywatność

Przetwarzanie odbywa się w przeglądarce. Każdy plik JSON może zajmować do 64 MiB. Łączny limit to 256 MiB danych JSON i 10 000 rozmów. Jeśli w pliku ZIP znajduje się kolejne archiwum, znajdź pliki rozmów za pomocą [przeglądarki archiwów](../archive-viewer/).

Podgląd nie pobiera zewnętrznych obrazów ani treści z linków. Sprawdź poufne informacje i odnośniki zewnętrzne, zanim udostępnisz notatkę lub otworzysz ją w innej aplikacji. Aby uzyskać wersję do druku, użyj [konwertera Markdown na PDF](../markdown-to-pdf-converter/).
