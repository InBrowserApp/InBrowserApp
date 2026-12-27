## Jak przekształcić kolumnę dat na YYYY-MM-DD

Skopiuj jedną kolumnę dat z arkusza bez nagłówka. Wklej ją tutaj, wybierz kolejność wejściową i `YYYY-MM-DD` dla dat ISO 8601. Na przykład przy dniu na początku `9/2/2024` staje się `2024-02-09`. Puste wiersze pozostają, więc możesz wkleić wyniki obok kolumny źródłowej.

Aby zachować dokładny format i zera początkowe, ustaw komórki docelowe jako zwykły tekst przed wklejeniem. Daty można też pobrać jako TXT. Konwersja odbywa się w przeglądarce.

## Czy 03/04/2026 oznacza marzec czy kwiecień?

W `DD/MM/YYYY` data oznacza 3 kwietnia. W `MM/DD/YYYY` to 4 marca. Tryb automatyczny sprawdza każdy wiersz osobno i prosi o wybór kolejności, gdy oba odczyty są możliwe. Sam ukośnik nie wskazuje konwencji nadawcy.

Dla ośmiu cyfr bez separatorów wybierz kolejność jawnie. Na przykład `20240229` z rokiem na początku to 29 lutego 2024 r. Ten sam dzień w 2023 r. jest nieprawidłowy. Lata w kalendarzu gregoriańskim wynoszą od `0001` do `9999`. Narzędzie zmienia zapis bez przesuwania dat między strefami czasowymi.

## Jakie daty można wkleić?

Użyj dat liczbowych bez godzin. Dla wartości takiej jak `45292` użyj [konwertera dat Excela](../excel-date-converter/). Dla sekund lub milisekund od 1970 r. użyj [konwertera znaczników Unix](../unix-timestamp-converter/). Aby utworzyć nowy zakres, wypróbuj [generator listy dat](../date-list-generator/).
