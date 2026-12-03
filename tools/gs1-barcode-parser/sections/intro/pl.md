## Co zawiera kod kreskowy GS1

Jeden skan kodu kreskowego GS1 może dostarczyć kilka wartości. Każdy identyfikator zastosowania GS1 (IZ) wskazuje, co oznaczają następujące po nim dane. W przykładzie `(01)09521234543213(17)271231(10)LOT-204B(21)00042` IZ (01) oznacza GTIN, (17) datę ważności w formacie YYMMDD, (10) numer partii, a (21) numer seryjny. Każde pole pojawia się w osobnym wierszu z zachowaniem zer wiodących.

## Wklej dane ze skanera lub adres GS1 Digital Link

Wklej dane ze skanera, który odczytał kod GS1-128, GS1 DataMatrix lub GS1 QR, albo użyj tekstu z nawiasami wydrukowanego pod kodem kreskowym. Adresy GS1 Digital Link, takie jak `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231`, również można odczytać bezpośrednio w przeglądarce. Wybierz **Kopiuj pola**, aby zachować odczytane wartości w czytelnej postaci.

## Sprawdź granice pól i daty

W surowych danych ze skanera separator grupy występuje po wartości o zmiennej długości, takiej jak numer partii, jeśli następuje po niej kolejne pole. Jeśli skaner pomija ten znak, użyj tekstu z nawiasami lub skonfiguruj skaner tak, aby przesyłał separator. W surowych danych parser przyjmuje też `{GS}` jako widoczny separator grupy. W [wykazie identyfikatorów zastosowania GS1](https://ref.gs1.org/ai/) sprawdzisz różnicę między datą minimalnej trwałości (15) a datą ważności (17).
