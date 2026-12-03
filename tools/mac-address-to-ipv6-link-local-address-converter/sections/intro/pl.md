## Co to jest adres IPv6 link-local?

Urządzenia na tym samym łączu sieciowym używają adresów IPv6 link-local między innymi do wykrywania sąsiadów. Adresy te należą do zakresu `fe80::/10`, a ruch o tym zasięgu pozostaje w obrębie łącza. Konwerter wyznacza jeden z możliwych adresów link-local na podstawie 48-bitowego adresu MAC, stosując metodę zmodyfikowanego EUI-64 opisaną w [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Kiedy to się przydaje

Wybierz **Pojedynczy adres**, aby sprawdzić jedno powiązanie, lub **Wiele adresów**, aby przekonwertować listę urządzeń i przenieść wyniki do arkusza kalkulacyjnego. Adres używany przez konkretne urządzenie sprawdzisz w jego ustawieniach sieciowych. Urządzenie może korzystać z adresu przypisanego ręcznie lub z innego identyfikatora interfejsu, na przykład opisanego w [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Jak działa mapowanie EUI-64

1. Znormalizuj adres MAC do 48 bitów.
2. Zaneguj `U/L bit` w pierwszym bajcie.
3. Wstaw `ff:fe` pośrodku, aby utworzyć 64-bitowy identyfikator interfejsu.
4. Umieść identyfikator interfejsu po `fe80::`, aby utworzyć adres link-local.

### Obsługiwane formaty wejściowe

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Konwersja zbiorcza i eksport CSV

Wybierz **Wiele adresów** i wklej po jednym adresie MAC w każdym wierszu. Przykładowo z `00:11:22:33:44:55` otrzymasz `fe80::211:22ff:fe33:4455`, a z `AA-BB-CC-DD-EE-FF` otrzymasz `fe80::a8bb:ccff:fedd:eeff`. Jedna lista może zawierać adresy w różnych obsługiwanych formatach.

Każdy wynik zachowuje numer wiersza i oryginalny adres MAC. Dotyczy to również powtarzających się wpisów. Konwerter pomija puste wiersze i oznacza błędne wpisy, aby można je było poprawić na liście. Przycisk **Pobierz CSV** zapisuje poprawnie przetworzone wiersze w kolejności wejściowej w kolumnach `line`, `mac_address` i `ipv6_link_local`. Konwersja i eksport odbywają się w przeglądarce.

### Opcjonalny sufiks interfejsu

Wpisz nazwę interfejsu, na przykład `eth0` lub `en0`, gdy polecenie lokalne potrzebuje identyfikatora strefy do wyboru łącza sieciowego. Konwerter dodaje `%` i nazwę interfejsu do pojedynczego wyniku lub do każdego wyniku na liście. Pozostaw pole puste, aby otrzymać same adresy IPv6.
