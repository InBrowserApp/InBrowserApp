## Wyodrębnianie klatek z GIF, APNG lub animowanego WebP

Otwórz animację i użyj numeru klatki lub przycisków ze strzałkami, aby przejrzeć poszczególne obrazy. Podgląd pokazuje całą klatkę taką jak podczas odtwarzania, łącznie z fragmentami zachowanymi z poprzednich klatek. Pobierz wybraną klatkę jako PNG z oryginalnymi wymiarami obszaru obrazu i przezroczystością.

## Zapisywanie wszystkich klatek i czasów ich wyświetlania

Wybierz **Pobierz wszystkie klatki jako ZIP**, aby zapisać serię ponumerowanych plików PNG. Archiwum zawiera plik `timing.csv` z nazwami plików PNG i czasem trwania każdej klatki w milisekundach, zapisanym w animacji. Niektóre programy wyświetlają bardzo krótkie klatki dłużej, niż wynika z danych w pliku. Na przykład 100 ms to jedna dziesiąta sekundy. Użyj tych danych, aby odtworzyć animację o różnych czasach wyświetlania klatek.

## Jak działa wyodrębnianie klatek z animacji?

Niektóre formaty zapisują tylko fragment obrazu, który zmienił się między klatkami. Narzędzie stosuje te zmiany, aby odtworzyć całą klatkę. Plik APNG może też zawierać osobny obraz statyczny dla starszych przeglądarek obrazów. Archiwum ZIP zawiera klatki animacji w kolejności odtwarzania. Pliki są przetwarzane lokalnie w przeglądarce.
