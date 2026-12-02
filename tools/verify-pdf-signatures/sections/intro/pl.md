## Jak sprawdzić podpisy cyfrowe w pliku PDF

Wybierz otrzymany PDF, na przykład umowę, fakturę lub raport. Weryfikacja rozpocznie się automatycznie i pokaże wynik dla każdego osadzonego podpisu cyfrowego lub znacznika czasu dokumentu. PDF pozostaje w Twojej przeglądarce. Wybierz **Wypróbuj podpisany PDF**, aby zobaczyć, jak w wynikach wygląda podpis oparty na certyfikacie.

## Co oznacza wynik kontroli integralności

Wynik **Integralność podpisanej treści potwierdzona** oznacza, że podpis kryptograficzny jest zgodny z bieżącym PDF-em. Wynik **Zmiany po podpisaniu** oznacza, że podpis jest zgodny z wcześniejszą podpisaną wersją, a plik zawiera dane dodane później. Nowa wersja może powstać po dodaniu kolejnego podpisu, aktualizacji formularza lub dodaniu informacji weryfikacyjnych. Jeśli dokument podpisano kilkakrotnie, sprawdź wynik każdego podpisu.

Wynik **Podpis niezgodny z danymi** oznacza, że podpisane bajty lub dane podpisu nie przeszły kontroli integralności. Inny wynik pojawia się przy nieobsługiwanym podpisie lub braku danych do weryfikacji. Komunikat **Brak podpisów cyfrowych** może się pojawić również wtedy, gdy w PDF-ie jest widoczny obraz podpisu lub puste pole do podpisania.

## Jak odczytać certyfikat podpisu i jego odcisk palca

Otwórz **Szczegóły podpisu**, aby zobaczyć posiadacza i wystawcę certyfikatu, okres jego ważności oraz odcisk palca SHA-256, jeśli te dane są dostępne. Podpisany plik zawiera certyfikat. Aby ustalić, do kogo należy i czy został unieważniony, porównaj go z certyfikatem z zaufanego źródła i wykonaj kontrole wymagane w Twojej organizacji. Czas podpisania zapisany w PDF może pochodzić z zegara urządzenia osoby podpisującej.

## Jakie formaty podpisu PDF można sprawdzić?

Narzędzie sprawdza odłączone podpisy CMS lub PKCS#7, podpisy PAdES z formatem `ETSI.CAdES.detached` oraz znaczniki czasu dokumentu zgodne z RFC 3161. Znacznik czasu wiąże wersję PDF z czasem zarejestrowanym przez usługę znakowania czasem. Zaufanie do certyfikatu i stan jego unieważnienia należy zweryfikować osobno.
