## Jak przekonwertować CSV na Parquet

Upuść plik CSV w kodowaniu UTF-8 lub kliknij **Wybierz plik CSV**. Konwerter wykrywa popularne separatory, takie jak przecinki, średniki, tabulatory i kreski pionowe. W razie potrzeby ustaw właściwy znak w menu **Separator**. Pozostaw opcję nagłówka włączoną, aby użyć pierwszego wiersza jako nazw kolumn. Wyłącz ją, jeśli pierwszy wiersz zawiera dane. Możesz też wypróbować konwersję na przykładowym pliku.

Sprawdź typy kolumn i przykładowe wartości, a następnie kliknij **Pobierz Parquet**. Otrzymasz plik Apache Parquet skompresowany metodą Snappy. Możesz odpytywać go za pomocą DuckDB albo odczytać w Pythonie za pomocą pandas i PyArrow. Parquet przechowuje dane kolumnami, dzięki czemu narzędzia analityczne mogą odczytywać tylko kolumny potrzebne do wykonania zapytania.

## Typy kolumn i zera wiodące

CSV przechowuje wartości jako tekst. Konwerter sprawdza wszystkie wiersze z danymi i proponuje typ Parquet dla każdej kolumny. Dostępne typy to tekst, 64-bitowa liczba całkowita ze znakiem, liczba zmiennoprzecinkowa podwójnej precyzji, wartość logiczna (`true` lub `false`) i data w formacie ISO (`YYYY-MM-DD`). Puste pola i brakujące komórki otrzymują wartość `null`. Możesz zmienić typ kolumny na **Tekst** lub wybrać inny dostępny typ pasujący do jej wartości.

Ciągi cyfr z zerami wiodącymi domyślnie otrzymują typ **Tekst**. Zachowaj ten typ dla kodów pocztowych, kodów produktów i identyfikatorów klientów, aby wartość taka jak `00123` pozostała bez zmian. Przy zapisie jako liczba całkowita ta sama wartość przyjmie postać `123`. Liczby podwójnej precyzji mogą zaokrąglać wartości dziesiętne. Jeśli zależy Ci na ich dokładnym zapisie, zachowaj je jako **Tekst**.

## Przetwarzanie lokalne i konwersja Parquet na CSV

Przeglądarka odczytuje i konwertuje plik w tle. Nic nie jest wysyłane. Maksymalny rozmiar pliku zależy od pamięci dostępnej w przeglądarce. Otwórz podlinkowaną przeglądarkę Parquet, aby sprawdzić schemat pliku wynikowego, przejrzeć wiersze lub wyeksportować cały plik Parquet do CSV.
