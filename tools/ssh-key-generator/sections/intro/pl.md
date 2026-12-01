## Czym jest para kluczy SSH?

Para kluczy SSH to klucz publiczny i klucz prywatny używane do uwierzytelniania na serwerach, u dostawców Git, w systemach wdrożeniowych i innych usługach opartych na SSH. Klucz publiczny można udostępniać. Klucz prywatny musi pozostać tajny.

Ten generator tworzy klucze Ed25519, RSA, ECDSA oraz ML-DSA-44 + Ed25519 w formacie OpenSSH w całości w przeglądarce. Pokazuje również odcisk SHA-256, czyli zwartą wartość, którą OpenSSH zwykle wyświetla podczas weryfikowania klucza.

## Kiedy używać tego narzędzia

- Utwórz klucz deweloperski dla serwera testowego, zdalnego repozytorium Git, kontenera lub tymczasowego środowiska laboratoryjnego.
- Wygeneruj klucz Ed25519, gdy potrzebujesz nowoczesnego, kompaktowego domyślnego wyboru dla nowego dostępu SSH.
- Wygeneruj klucz RSA, gdy starsza usługa nie obsługuje Ed25519.
- Skopiuj klucz publiczny do `authorized_keys`, pozostawiając klucz prywatny na swoim urządzeniu.

## Jak wybrać algorytm

Ed25519 jest najlepszym domyślnym wyborem dla większości nowych kluczy SSH, ponieważ jest mały, szybki i szeroko obsługiwany przez bieżące wersje OpenSSH. RSA jest przydatny dla zgodności ze starszymi urządzeniami, starszymi serwerami Git lub wymaganiami zasad, które nadal oczekują kluczy RSA.

W przypadku RSA 4096 bitów to zachowawcza wartość domyślna. Mniejsze klucze 2048-bitowe są szybsze i nadal powszechne, ale wiele zespołów preferuje dziś 3072 lub 4096 bitów dla nowych kluczy długoterminowych.

ECDSA obsługuje krzywe P-256, P-384 i P-521. Wybierz krzywą obsługiwaną przez system docelowy.

ML-DSA-44 + Ed25519 to hybrydowy postkwantowy algorytm podpisu do uwierzytelniania przez SSH. Wygenerowany klucz `ssh-mldsa44-ed25519` ma format domyślnie włączony w [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Sprawdź, czy klient i serwer obsługują ten format. Klient i serwer uzgadniają postkwantową wymianę kluczy, np. `mlkem768x25519-sha256`, niezależnie od klucza używanego do logowania.

Aby utworzyć klucz FIDO2, podłącz klucz bezpieczeństwa i uruchom lokalnie polecenie `ssh-keygen -t ed25519-sk`. Jeśli urządzenie uwierzytelniające wymaga ECDSA, użyj polecenia `ssh-keygen -t ecdsa-sk`. Urządzenie będzie potrzebne przy logowaniu.

## O czym pamiętać

- Szyfrowanie klucza prywatnego jest domyślnie włączone. Użyj długiego, unikalnego hasła do klucza osobistego. Szyfrowanie możesz wyłączyć na potrzeby automatyzacji lub użycia tymczasowego.
- Przechowuj klucz prywatny z restrykcyjnymi uprawnieniami, np. `chmod 600 <key-file>`.
- Nie wklejaj kluczy prywatnych do zgłoszeń, czatów, dzienników ani nieznanych stron internetowych.
- Wymieniaj klucze, gdy laptop, sekret CI lub kopia zapasowa zawierające klucz prywatny mogły zostać ujawnione.
