## Jak połączyć napisy w dwóch językach?

1. Wybierz dwa pliki z napisami do tego samego filmu. Do każdego pola możesz dodać plik SRT lub WebVTT.
2. W polu **Napisy u góry** umieść plik w języku, który chcesz czytać jako pierwszy. Użyj przycisku **Zamień kolejność napisów**, aby drugi język znalazł się u góry.
3. Sprawdź podgląd napisów dwujęzycznych i wybierz **Pobierz SRT**. Oba pliki źródłowe i połączone napisy pozostają na Twoim urządzeniu.

## Jak są łączone napisy, które pokrywają się w czasie?

Narzędzie porównuje czasy wyświetlania, aby ustalić, które fragmenty pojawią się razem. Jeśli pierwszy fragment trwa od 2 do 6 s, a drugi od 4 do 8 s, powstają trzy przedziały. W przedziale 2–4 s wyświetla się tylko pierwszy fragment, w przedziale 4–6 s oba, a w przedziale 6–8 s tylko drugi. Ta zasada działa też wtedy, gdy jeden dłuższy fragment pokrywa się z kilkoma krótszymi w drugim języku.

## Jak przygotować pliki z napisami?

Użyj gotowych napisów w obu językach do tej samej wersji filmu. Zsynchronizuj je z filmem przed połączeniem. Plik SRT zachowuje tekst oraz pogrubienie, kursywę i podkreślenie. Ustawienia położenia, arkusze stylów oraz identyfikatory fragmentów WebVTT pozostają w pliku źródłowym. Narzędzie wczytuje pliki UTF-8 oraz pliki UTF-16 ze znacznikiem kolejności bajtów (BOM), a wynik zapisuje w UTF-8. Aby otworzyć plik w starszym kodowaniu lub przekonwertować inny tekstowy format napisów, użyj narzędzia **Konwerter napisów**.
