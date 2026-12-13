## Eksportuj arkusz do przenośnego formatu

Otwórz lokalny plik .xlsx, .xlsm, .xltx, .xltm lub .numbers albo upuść go w eksporterze. Wybierz arkusz według jego oryginalnej nazwy, także spośród ukrytych arkuszy, i wybierz CSV, TSV, JSON lub Markdown. Przejrzyj wynik, skopiuj go lub pobierz plik UTF-8 o nazwie utworzonej z nazw skoroszytu i arkusza. Zastąpienie lub zamknięcie pliku anuluje niezakończone operacje i usuwa poprzednie pliki do pobrania. Przeglądarka XLSX również udostępnia działanie „Eksportuj arkusz” dla bieżącego arkusza.

Domyślny zakres komórek to najmniejszy prostokąt zawierający zapisane wartości lub formuły. Puste komórki i wiersze wewnątrz tego prostokąta pozostają w wyniku. Możesz wpisać inny zakres, na przykład A1:D20, i wybrać „Zastosuj zakres”. Pusty arkusz daje pusty plik tekstowy lub pustą tablicę JSON, chyba że jawnie wybierzesz zakres.

## Konwersja Apple Numbers do CSV

Otwórz niezaszyfrowane archiwum `.numbers` z Numbers 3 lub nowszego. Każda tabela pojawia się osobno z nazwą arkusza i tabeli. Na przykład arkusz Budget z tabelami Income i Expenses daje dwa pliki CSV po pobraniu wszystkich tabel jako ZIP. Aby skopiować jedną tabelę, wybierz ją na liście i pozostaw format CSV. Możesz też podać mniejszy zakres, np. `A1:D20`.

Sformatowane daty zawierają godzinę. Czas trwania jest wyrażany w dniach, więc 12 godzin to 0,5. Formuły używają zapisanych wyników. CSV pomija oryginalny układ, wykresy i style. Aby zachować kilka tabel razem w skoroszycie, użyj [konwertera Numbers na Excel](../numbers-to-xlsx-converter/).

## Jak wyeksportować wszystkie arkusze Excela do CSV w jednym pliku ZIP

Otwórz skoroszyt z kilkoma arkuszami i wybierz **Pobierz wszystkie arkusze jako CSV (ZIP)**. Każdy arkusz w archiwum ma własny plik CSV nazwany tak jak jego karta. Na przykład skoroszyt z kartami January i February da jeden plik ZIP zawierający `January.csv` i `February.csv`. Niedozwolone znaki w nazwach plików zostaną zastąpione, a do powtarzających się nazw zostanie dopisany numer.

Archiwum zawiera również ukryte i puste arkusze. Każdy CSV korzysta z domyślnego zakresu danych danego arkusza. Wartości komórek są zapisywane w postaci wyświetlanej w arkuszu, jako tekst w kodowaniu UTF-8. Aby wyeksportować tylko część arkusza lub wybrać inny format czy sposób zapisu wartości, użyj ustawień eksportu pojedynczego arkusza.

## Wybierz sposób przedstawiania wartości i nagłówków

Tekst sformatowany stosuje obsługiwane formaty liczb, zachowując wyświetlane daty i formaty liczb z zerami wiodącymi tam, gdzie są dostępne. Formaty zależne od ustawień regionalnych mogą różnić się od Excela. Zapisane wartości zachowują liczby i wartości logiczne; daty pozostają numerami seryjnymi skoroszytu bez przypisywania strefy czasowej. Komórki tekstowe zachowują tekst w obu trybach. Formuły wykorzystują zapisane wyniki bez przeliczania. Brak zapisanego wyniku oznacza pustą komórkę i powiadomienie w interfejsie. Błędy arkusza pozostają czytelnymi ciągami znaków, takimi jak #DIV/0!.

CSV i TSV ujmują w cudzysłowy pola zawierające separatory, cudzysłowy lub podziały wiersza. JSON jest tablicą tablic wierszy: pierwszy wiersz pozostaje w danych, powtarzające się lub puste nagłówki nie stają się kluczami obiektów, a puste komórki używają null. Markdown może potraktować pierwszy wiersz jako nagłówek lub dodać pusty nagłówek nad wszystkimi wierszami danych. Znaki Markdown, HTML, kreski pionowe i podziały wiersza w komórkach są zabezpieczane znakami ucieczki lub przedstawiane w bezpieczny sposób. Importuj kolumny jako tekst, aby zachować identyfikatory takie jak `00123` lub ciągi zaczynające się od `=`. Pobierane pliki używają UTF-8 bez znacznika kolejności bajtów; podczas importowania do innej aplikacji wybierz UTF-8.

## Przetwarzanie lokalne i zgodność

Skoroszyt pozostaje w tej przeglądarce i nie jest przesyłany na serwer ani zapisywany przez narzędzie. Makra, skrypty i zewnętrzne połączenia danych nie są uruchamiane ani odświeżane. Ukryte wiersze i kolumny są uwzględniane w wybranym zakresie. Scalone komórki nie są rozwijane do powtarzających się wartości. Wykresy, obrazy, komentarze i style skoroszytu nie są częścią tych formatów tekstowych.

Zaszyfrowane, uszkodzone i nieobsługiwane skoroszyty powodują wyświetlenie jasnego komunikatu o błędzie. Przy eksporcie dużej ilości danych przeglądarce może zabraknąć pamięci. Narzędzie eksportuje zapisane dane; nie edytuje skoroszytu ani nie gwarantuje, że inny program do arkuszy kalkulacyjnych zinterpretuje pola zwykłego tekstu w ten sam sposób.
