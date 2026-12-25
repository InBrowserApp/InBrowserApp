## Jak utworzyć link do wysyłania e-maili?

Wpisz adres odbiorcy, np. `hello@example.com`. Aby przygotować nadawcy wersję roboczą, dodaj temat lub treść bez formatowania. Kolejne adresy oddzielaj przecinkami. Jeśli chcesz utworzyć szablon dla różnych odbiorców, zostaw pole „Do” puste.

- **Link mailto** wklej w pole adresu URL w edytorze strony, przycisku lub podpisu. Na przykład `mailto:hello@example.com?subject=Order%20status` uzupełni adres odbiorcy i temat „Order status” („Status zamówienia”).
- **Kod HTML** wklej do kodu źródłowego strony. Wybierz tekst widoczny w linku, np. „Zapytaj o zamówienie”. Nie pojawi się on w wiadomości.

## Spacje, znaki specjalne i podziały wierszy

W adresie mailto spacja zmienia się w `%20`, znak plus w `%2B`, a przejście do nowego wiersza w `%0D%0A`. Wpisz oryginalny tekst bez wcześniejszego kodowania. Na przykład `A & B` zmieni się w `A%20%26%20B`. W kodzie HTML pola oddziela zapis `&amp;`, dzięki czemu przeglądarka poprawnie odczyta adres. Pojedynczą wartość sprawdzisz w [narzędziu do kodowania i dekodowania składników URL](/pl/tools/url-component-encoder-decoder/).

## Co się stanie po kliknięciu linku?

Skonfigurowana aplikacja pocztowa może otworzyć wersję roboczą wiadomości. Nadawca może ją edytować i zdecydować, czy ją wysłać. Niektóre aplikacje pomijają pola DW lub UDW, skracają długie wiadomości albo wymagają ustawienia domyślnej aplikacji pocztowej. Pisz krótko i przetestuj link na urządzeniach, na których będzie używany. Standardowy link mailto nie pozwala dodać załączników.

W samym linku widać wszystkie pola, również adresy z pola UDW. Nie umieszczaj prywatnych adresów ani poufnych danych w publicznych linkach. Generator przyjmuje zwykłe adresy e-mail zapisane znakami ASCII, bez nazw wyświetlanych. [Walidator e-mail](/pl/tools/email-validator/) sprawdzi budowę adresu, ale nie potwierdzi istnienia skrzynki.
