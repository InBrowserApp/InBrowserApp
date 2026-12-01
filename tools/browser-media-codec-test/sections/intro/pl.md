## Sprawdzanie odtwarzania i nagrywania w przeglądarce

Otwórz **Wideo** lub **Audio**, aby porównać popularne formaty multimedialne. Każdy wiersz pokazuje dokładny typ MIME użyty w sprawdzeniu. **Odtwarzanie** sprawdza, czy odtwarzacz HTML przeglądarki potrafi odtworzyć daną kombinację. **Nagrywanie** sprawdza, czy MediaRecorder w przeglądarce obsługuje tę samą kombinację jako format wyjściowy. Test sprawdza przeglądarkę na tym urządzeniu bez wczytywania filmu, otwierania pliku ani proszenia o dostęp do kamery lub mikrofonu.

Przeglądarka może na przykład odtwarzać dźwięk MP3 i nagrywać w WebM z Opus. Wybierając format do nagrywania w aplikacji internetowej, porównaj kolumnę **Nagrywanie** w przeglądarkach, które musisz obsłużyć. Jeśli plik się nie otwiera, zacznij od kolumny **Odtwarzanie**.

## Sprawdzanie konkretnego kontenera i kodeka

Kontener taki jak MP4 lub WebM może zawierać różne ścieżki obrazu i dźwięku. Opcjonalny parametr `codecs` opisuje te ścieżki dokładniej niż rozszerzenie pliku. Aby sprawdzić WebM z obrazem VP9 i dźwiękiem Opus, wpisz `video/webm; codecs="vp9,opus"` w sekcji **Sprawdź typ MIME** i wybierz **Sprawdź**. Ścieżki w istniejącym pliku możesz rozpoznać za pomocą narzędzia [Przeglądarka informacji o multimediach](../media-info-viewer/).

## Interpretacja wyników

- **Raczej tak** oznacza, że przeglądarka spodziewa się odtworzyć podany typ. **Niepewne** oznacza, że potrzeba dodatkowych informacji, często o ścieżkach lub profilu kodeka.
- **Tak** w kolumnie **Nagrywanie** oznacza, że MediaRecorder zgłasza, że może utworzyć nagranie w podanym formacie. **Niedostępne** oznacza, że przeglądarka nie udostępnia mechanizmu sprawdzania obsługi nagrywania.
- **Brak obsługi** oznacza, że przeglądarka zgłasza brak obsługi podanego typu MIME w tej kolumnie. Wpisując własny typ, sprawdź pisownię i listę kodeków.

Deklaracja przeglądarki dotyczy wyświetlonego typu. Sprawdzenie obsługi nagrywania może rozpoznać kodek bez weryfikacji wszystkich szczegółów jego profilu lub poziomu. Dokładny profil kodeka, rozdzielczość, głębia bitowa, system operacyjny i dostępny sprzęt mogą wpływać na odtwarzanie lub nagrywanie. Jeśli plik w obsługiwanym formacie nie działa, sprawdź jego ścieżki i spróbuj go odtworzyć w docelowej przeglądarce i na docelowym urządzeniu.
