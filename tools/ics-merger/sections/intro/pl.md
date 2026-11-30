## Połącz pliki kalendarza ICS

Dodaj co najmniej jeden plik `.ics` z Kalendarza Google, Kalendarza Apple, Outlooka lub innej aplikacji kalendarza. Sprawdź liczbę wpisów w poszczególnych plikach, a następnie pobierz jeden scalony plik ICS. Jeśli aplikacja wyeksportowała archiwum ZIP, rozpakuj je przed wybraniem plików kalendarza. Wypróbuj przykład i zobacz, jak nowsza wersja wydarzenia zastępuje kopię ze starszego eksportu.

## Jak narzędzie rozpoznaje duplikaty i aktualizacje wydarzeń?

Narzędzie porównuje identyfikatory wydarzeń (UID). W przypadku zmienionego wystąpienia wydarzenia cyklicznego uwzględnia też identyfikator tego wystąpienia. Zachowuje kopię z najwyższym numerem wersji. Jeśli numery wersji są takie same, decyduje nowsza data modyfikacji lub znacznik czasu. Jeśli te wartości również są równe, narzędzie zachowuje pierwszą kopię według kolejności plików. Wydarzenia o tym samym tytule mogą pozostać osobno. Zmienione wystąpienie jest zapisywane jako osobny wpis obok serii cyklicznej.

## Zachowaj daty i godziny wydarzeń

Nowy kalendarz zachowuje daty wydarzeń całodniowych, reguły powtarzania, zmienione wystąpienia i przypomnienia. Zachowuje też definicje stref czasowych zapisane w plikach i używane przez eksportowane wpisy. Jeśli dwa takie wpisy korzystają ze sprzecznych definicji tej samej strefy czasowej, przed pobraniem usuń jeden z plików powodujących konflikt. Dzięki temu wydarzenia zachowają swoje godziny w czasie lokalnym.

## Zaimportuj scalony kalendarz

W Kalendarzu Google wybierz **Ustawienia → Importuj/eksportuj**, a w Kalendarzu Apple wybierz **Plik → Importuj**. Jeśli chcesz najpierw sprawdzić połączony harmonogram, otwórz go w narzędziu [Przeglądarka plików kalendarza ICS](../ics-calendar-viewer/). Narzędzie tworzy plik na Twoim urządzeniu i pozostawia kalendarze źródłowe bez zmian.
