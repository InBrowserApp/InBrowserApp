## Jak wyodrębnić napisy z MP4

Wybierz lokalny plik MP4, M4V lub MOV. Pierwsza obsługiwana ścieżka napisów otworzy się automatycznie. Jeśli film ma kilka ścieżek, użyj menu ścieżek, aby zmienić język. Numer ścieżki pomaga odróżnić napisy w tym samym języku lub bez oznaczenia języka.

Sprawdź tekst i znaczniki czasu w podglądzie. Wybierz **SRT** dla większości odtwarzaczy i edytorów wideo lub **WebVTT** dla odtwarzacza HTML. Skopiuj tekst lub pobierz plik UTF-8. Zmiana formatu wyjściowego nie zmienia wybranej ścieżki. Film pozostaje bez zmian na urządzeniu.

## Dlaczego nie ma ścieżek napisów?

Narzędzie odczytuje napisy MPEG-4 Timed Text możliwe do wybrania (tx3g / UTF-8, zwane też mov_text). Spróbuj wyłączyć napisy w odtwarzaczu. Jeśli tekst pozostaje na ekranie, może być wypalony w obrazie. Odtwarzacz może też wczytywać napisy z osobnego pliku lub serwisu streamingowego. Takie napisy znajdują się poza plikiem MP4.

Napisy obrazowe, chronione ścieżki i inne nieobsługiwane formaty nie mogą być tutaj wyodrębnione. Aby utworzyć nowe napisy z mowy, wypróbuj [generator napisów do wideo](../video-subtitle-generator/). Dla filmów Matroska użyj [narzędzia do wyodrębniania ścieżek MKV](../mkv-track-extractor/).

## Ponowne użycie wyodrębnionych napisów

Umieść plik napisów obok filmu i nadaj obu tę samą nazwę bazową dla odtwarzaczy automatycznie wczytujących pliki towarzyszące. Na przykład połącz `lesson.mp4` z `lesson.srt`. Czcionki, kolory i pozycje na ekranie mogą się zmienić podczas konwersji.

Użyj [konwertera napisów](../subtitle-converter/), aby uzyskać transkrypcję tekstową lub inny format napisów. Aby napisy były widoczne na stałe, [wypal je w wideo](../burn-subtitles-into-video/).
