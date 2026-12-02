## Jak zsynchronizować napisy z filmem?

1. Wybierz plik SRT lub samodzielny plik WebVTT. Narzędzie wpisze czasy rozpoczęcia dwóch fragmentów napisów z początku i końca pliku. Możesz je zmienić, aby skorzystać z dwóch fragmentów, które łatwo odnajdziesz w filmie.
2. Dla każdego punktu synchronizacji znajdź odpowiadający mu moment w filmie i wpisz go w polu **Właściwy czas w filmie**. Wybierz dwa odległe od siebie momenty w tej samej wersji filmu.
3. Porównaj czasy w podglądzie, a następnie pobierz poprawiony plik napisów w formacie źródłowym. Plik pozostaje na Twoim urządzeniu.

## Przykład korekty narastającego przesunięcia

Załóżmy, że napis z czasu 00:00:10.000 powinien pojawić się w filmie w chwili 00:00:11.000, a napis z czasu 00:01:50.000 w chwili 00:01:53.000. Wpisz te dwie pary czasów. Po korekcie napis z czasu 00:01:00.000 pojawi się w chwili 00:01:02.000. Narzędzie według tej samej reguły przelicza czasy rozpoczęcia i zakończenia każdego fragmentu. Jeśli wszystkie napisy są przesunięte o tyle samo, wpisz taką samą różnicę dla obu punktów.

## Co zachowuje poprawiony plik?

Tekst napisów pozostaje taki sam. W WebVTT zachowywane są ustawienia fragmentów, style i regiony, a znaczniki czasu wewnątrz fragmentów są przeliczane razem z nimi. Części wypadające przed 00:00 są przycinane. Dwa punkty synchronizacji korygują przesunięcie, które zmienia się równomiernie w tej samej wersji filmu. Jeśli musisz najpierw otworzyć napisy w innym formacie lub kodowaniu, użyj narzędzia **Konwerter napisów**. Narzędzie wczytuje pliki UTF-8 oraz pliki UTF-16 ze znacznikiem kolejności bajtów (BOM), a wynik zapisuje w UTF-8.
