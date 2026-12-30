## Połącz kanały Slack w jednym arkuszu

Otwórz eksport obszaru roboczego Slack w ZIP, aby połączyć dzienne pliki JSON takie jak `general/2024-01-01.json`. Folder identyfikuje rozmowę. Folder wiadomości bezpośrednich może pokazywać ID. Dostępne są tylko rozmowy zawarte w eksporcie.

Możesz też wybrać razem dzienne pliki JSON. Dodaj `users.json` lub `org_users.json` z tego samego obszaru, aby odczytać nazwy nadawców. Bez folderu kolumna kanału używa ID kanału wiadomości, jeśli istnieje, w przeciwnym razie jest pusta. Jeśli profil nie pasuje, sprawdź ID nadawcy.

## Znajdź odpowiedzi w wątku

Każdy wiersz to wiadomość. Filtruj według kanału i porównaj `thread_ts` odpowiedzi z `ts` wiadomości nadrzędnej. Na przykład odpowiedź z `thread_ts` równym `1704067200.000100` należy do wiadomości z tym znacznikiem w tym samym kanale. Importuj obie kolumny jako tekst w Excelu, aby zachować wszystkie cyfry. Czytelna kolumna czasu używa UTC.

CSV zachowuje wyeksportowany tekst, w tym kody wzmianek Slack, i dostępne nazwy plików. Wpisy botów i udostępnienia plików są uwzględnione. Zdarzenia administracyjne, rekordy edycji i usunięcia, nieobsługiwane podtypy i błędne wpisy liczą się jako pominięte. Rozbudowane układy i reakcje nie są odtwarzane. Wiersze zachowują kolejność plików. Nakładające się pliki mogą powtarzać wiadomości.

## Przed udostępnieniem CSV

Konwersja odbywa się lokalnie. Linki i załączniki nie są otwierane. CSV UTF-8 dodaje apostrof przed potencjalnymi formułami arkusza. Sprawdź treść wiadomości pod kątem prywatnych danych i usuń identyfikatory [redaktorem kolumn CSV](../csv-column-redactor/). Dla innych struktur JSON użyj [konwertera JSON do CSV](../json-to-csv-converter/).
