## Sprawdź łańcuch certyfikatów PEM

Otwórz pakiet certyfikatów PEM, np. `fullchain.pem`, lub wklej bloki certyfikatów. Zacznij od certyfikatu końcowego i dodaj pośrednie certyfikaty CA w kolejności odpowiadającej wystawcom. Jeśli masz certyfikat główny, możesz umieścić go w ostatnim bloku. Wybierz **Sprawdź łańcuch**, aby zobaczyć wystawcę każdego certyfikatu, daty ważności w UTC i wynik sprawdzenia podpisu.

## Znajdź brakującego lub niepasującego wystawcę

Analizator sprawdza każdy certyfikat względem kolejnego w pakiecie. Jeśli nazwa wystawcy się różni, sprawdź kolejność i poszukaj brakującego certyfikatu pośredniego. Jeśli nazwy się zgadzają, ale podpisu nie da się zweryfikować, być może masz certyfikat wystawcy o tej samej nazwie i innym kluczu. Analizator sprawdza też oznaczenie CA w ograniczeniach podstawowych wystawcy oraz limit długości ścieżki. Jeśli określono zastosowania klucza, analizator sprawdza, czy obejmują podpisywanie certyfikatów.

Serwery TLS zwykle wysyłają certyfikat końcowy i certyfikaty pośrednie. Jeśli wystawcy ostatniego certyfikatu nie ma w pakiecie, ustal, czy brakuje certyfikatu pośredniego, który serwer musi wysłać, czy certyfikatu głównego, któremu klient już ufa. Poprawny podpis własny dotyczy dostarczonego certyfikatu. Zaufanie do niego wynika z kotwic zaufania skonfigurowanych w kliencie.

## Jak rozumieć ważność i zaufanie

Okres ważności jest porównywany z bieżącym czasem na urządzeniu. Te kontrole pomagają zbadać zawartość pakietu PEM. Na to, czy dana aplikacja zaakceptuje łańcuch, wpływają magazyn zaufanych certyfikatów klienta, nazwa hosta, przeznaczenie certyfikatu, informacje o unieważnieniu oraz dodatkowe reguły walidacji ścieżki. Pakiet pozostaje w przeglądarce. Zobacz [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) w sprawie profili certyfikatów oraz [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) w sprawie sprawdzania z użyciem wskazanego magazynu zaufanych certyfikatów.
