## Jak sprawdzić plik PDF/A

Wybierz lub upuść plik PDF, aby rozpocząć sprawdzanie zgodności. Tryb **Automatycznie** korzysta z deklaracji PDF/A wykrytej w pliku. Jeśli deklaracji nie ma, używa **PDF/A-2b**. Gdy archiwum, system ewidencji lub portal do składania dokumentów wymaga określonego profilu, wybierz go w polu **Sprawdź według profilu**. veraPDF sprawdza oryginalny dokument lokalnie w Twojej przeglądarce.

## Co jest sprawdzane podczas weryfikacji zgodności z PDF/A?

PDF/A to rodzina standardów ISO 19005 do długoterminowej archiwizacji dokumentów PDF. Reguły zależą od profilu i obejmują między innymi osadzone czcionki, zarządzanie kolorem, metadane, szyfrowanie oraz dopuszczalne załączniki. Wynik podaje deklarację wykrytą w pliku PDF i profil użyty do sprawdzenia. Oznaczenie PDF/A w pliku deklaruje zgodność, którą narzędzie weryfikuje na podstawie reguł.

## Jak odczytać wyniki i pobrać raport

Wynik zgodności oznacza, że plik przeszedł kontrole wybranego profilu, które veraPDF był w stanie wykonać. Jeśli wystąpiły błędy, zacznij od wskazanych punktów ISO. Rozwiń szczegóły reguły, aby zobaczyć przykłady nieudanych sprawdzeń i miejsca, w których veraPDF je wykrył. Jedna reguła może być naruszona w wielu miejscach, na przykład na kilku stronach lub w kilku czcionkach. Otwórz komunikaty parsera, aby sprawdzić problemy napotkane podczas odczytu pliku. Pobierz raport JSON, aby zachować profil, liczby niezgodności i dostępne dane diagnostyczne w swojej dokumentacji.

## Które profile PDF/A można sprawdzić?

Możesz sprawdzić **PDF/A-1a i 1b**, **PDF/A-2a, 2b i 2u**, **PDF/A-3a, 3b i 3u** oraz **PDF/A-4, 4e i 4f**. Wybierz dokładnie ten profil, który akceptuje odbiorca. Jeśli utworzysz nową kopię archiwalną w konwerterze do PDF/A, sprawdź ją przed przesłaniem.
