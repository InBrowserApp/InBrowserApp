## Jak wyeksportować wiadomości Instagram do CSV

W Centrum kont otwórz **Twoje informacje i uprawnienia** i poproś o eksport na urządzenie dla właściwego profilu Instagram. Wybierz wiadomości, sprawdź zakres dat i wybierz **JSON**. Pobrany HTML nie może być tutaj konwertowany.

Otwórz ZIP lub rozpakuj go i wybierz razem ponumerowane pliki jednej rozmowy. Szukaj ścieżki takiej jak `messages/inbox/alex_123/message_1.json`. Uwzględnij `message_2.json` i kolejne części, jeśli istnieją. Unikaj nakładających się eksportów, ponieważ duplikaty są zachowywane.

## Co zawiera każdy wiersz?

Jedna wiadomość staje się jednym wierszem. Na przykład `timestamp_ms` o wartości `1704067200000` staje się `2024-01-01T00:00:00.000Z`. Sortuj kolumnę UTC według czasu. Filtruj według rozmowy lub pliku źródłowego, aby rozdzielić czaty o tej samej nazwie.

Zdjęcie może mieć pustą wiadomość i ścieżkę w kolumnie multimediów. Udostępnione linki i ścieżki pozostają tekstem. Zachowaj oryginalne archiwum dla samych plików. Rekordy bez użytecznego nadawcy lub znacznika czasu są liczone osobno. Konwerter nie odzyskuje usuniętych wiadomości.

## Sprawdź podgląd przed udostępnieniem

Niektóre eksporty zapisują bajty UTF-8 jako znaki Latin-1. Jeśli widzisz `cafÃ©` zamiast `café`, włącz naprawę tekstu. Pozostaw ją wyłączoną, aby zachować oryginalne ciągi. CSV UTF-8 ujmuje pola w cudzysłowy i dodaje apostrof przed potencjalnymi formułami arkusza.

Konwersja odbywa się lokalnie. Przed udostępnieniem usuń prywatne dane za pomocą [redaktora kolumn CSV](../csv-column-redactor/). Do porównania obserwowanych kont użyj [narzędzia do porównywania obserwujących Instagram](../instagram-followers-checker/).
