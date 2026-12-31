## Jak pobrać historię aktywności ze Stravy?

Na stronie Stravy wybierz **Ustawienia → Moje konto**. W sekcji „Pobierz dane swojego konta” wybierz **Rozpocznij**, a następnie „Poproś o pobranie”. Otwórz link z wiadomości e-mail, rozpakuj pobrane archiwum i wybierz plik `activities.csv` z głównego folderu. Pojedynczy plik GPX ani arkusz ze zmienionymi nazwami kolumn nie zadziałają.

Przeglądarka przetwarza plik lokalnie. Nie trzeba się tu logować ani łączyć konta. Zestawienie pomija nazwy, opisy i trasy aktywności. Przed udostępnieniem kopii sprawdź liczby i nazwy typów aktywności.

## Porównaj lata i dyscypliny

Wybierz rok, aby zobaczyć podział aktywności według dyscyplin, lub wskaż dyscyplinę, aby porównać lata. Połącz oba filtry, żeby przeanalizować jeden sezon biegowy lub kolarski. Rok pochodzi z daty zapisanej w eksporcie, bez przeliczania strefy czasowej. Każdy wiersz liczy się raz, nawet jeśli dwa wiersze opisują ten sam trening.

Bieg na 5 km i przejazd rowerem na 20 km dają razem 25 km, czyli około 15,53 mili. Po wybraniu samego biegania pozostanie 5 km. Aby przyjrzeć się jednej zarejestrowanej trasie, otwórz odpowiedni plik w [przeglądarce FIT](../fit-viewer/).

## Które pomiary wchodzą do zestawienia?

Standardowy eksport zawiera dwie kolumny dystansu. Narzędzie korzysta z drugiej, w której dystans podano w metrach, dzięki czemu unika zaokrąglonych wartości z pierwszej kolumny. Czas ruchu (`hh:mm:ss`) obejmuje sekundy spędzone w ruchu z pominięciem postojów zarejestrowanych przez Stravę. Suma przewyższeń uwzględnia tylko metry pokonane w górę, bez odejmowania spadków wysokości. Narzędzie przelicza sumy na wybrane jednostki przed zaokrągleniem.

Narzędzie pomija wiersze bez liczbowego identyfikatora aktywności, czterocyfrowego roku lub typu aktywności. Brakujące lub błędne pomiary są pomijane tylko przy obliczaniu odpowiednich sum. Trening stacjonarny może się więc liczyć jako aktywność bez dystansu. Aby obliczyć tempo pojedynczego biegu na podstawie czasu i dystansu, skorzystaj z [kalkulatora tempa biegu](../running-pace-calculator/).
