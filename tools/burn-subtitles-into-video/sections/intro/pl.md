## Jak wypalić plik SRT lub WebVTT w wideo

Wybierz wideo MP4 lub WebM i pasujący plik `.srt` lub `.vtt`. Wybierz **Przejdź do pierwszego napisu**, aby sprawdzić tekst, a następnie odtwórz podgląd lub przewiń go, aby sprawdzić synchronizację. Dostosuj **Rozmiar tekstu** i **Położenie**. Wybierz **Wypal napisy w wideo**, poczekaj na eksport i pobierz nowy plik. Oryginalne pliki pozostaną bez zmian.

Na przykład napis od `00:00:02,000` do `00:00:05,000` pojawi się po dwóch sekundach i zniknie po pięciu. Jeśli imię osoby mówiącej jest już wyświetlane na dole obrazu, wybierz **Góra**, aby pozostało widoczne.

## Wypalone napisy czy osobna ścieżka napisów?

Wypalone napisy stają się częścią obrazu. Pozostają widoczne, gdy platforma społecznościowa usuwa ścieżki napisów lub widz ogląda bez dźwięku. Widzowie nie mogą ich wyłączyć, zmienić języka ani rozmiaru. Zachowaj oryginalne wideo i plik napisów, jeśli później możesz potrzebować innej wersji.

Jeśli musisz jeszcze dokonać transkrypcji mowy lub chcesz napisów, które można włączać i wyłączać, użyj [generatora napisów do wideo](../video-subtitle-generator/). Do innych formatów napisów użyj [konwertera napisów](../subtitle-converter/). Jeśli napisy stopniowo tracą synchronizację, popraw je przed eksportem za pomocą [narzędzia do synchronizacji napisów](../subtitle-drift-fixer/).

## Wyświetlanie tekstu, dźwięk i jakość wideo

Podgląd i eksport używają tego samego białego tekstu na ciemnym tle. Długie wiersze są zawijane, a nakładające się napisy wyświetlane razem. Narzędzie używa tekstu i czasu z pliku napisów. Niestandardowe czcionki, kolory, animacje i instrukcje pozycjonowania są pomijane. Dostępne znaki zależą od czcionek na urządzeniu.

Podczas eksportu obraz jest ponownie kodowany, a dźwięk zachowany w tym samym formacie kontenera, MP4 lub WebM. Rozmiar pliku i jakość obrazu mogą się zmienić. Przetwarzanie odbywa się lokalnie i zależy od obsługi kodeków przez przeglądarkę oraz dostępnej pamięci. Nie zamykaj tej karty, dopóki plik nie będzie gotowy do pobrania.
