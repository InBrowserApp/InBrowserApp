## Jak znaleźć zduplikowane kontakty w pliku VCF?

W aplikacji do obsługi kontaktów wyeksportuj książkę adresową jako plik vCard. Wybierz powyżej plik `.vcf` w kodowaniu UTF-8, aby sprawdzić go na swoim urządzeniu. Aby porównać dwa eksporty, najpierw [scal pliki VCF](../vcf-merger/). Jeśli chcesz przejrzeć każdą kopię, wyłącz tam usuwanie identycznych wizytówek.

Każda grupa pokazuje numer telefonu lub adres e-mail występujący na co najmniej dwóch różnych wizytówkach. Porównaj imiona i nazwiska, organizacje oraz dane kontaktowe. Na przykład dwie wersje kontaktu mogą zawierać ten sam adres e-mail, ale tylko jedna z nich ma numer telefonu komórkowego. Pomiń starszą wizytówkę dopiero po upewnieniu się, że nie zawiera już potrzebnych Ci informacji.

## Które dane decydują o dopasowaniu?

- Przy porównywaniu adresów e-mail wielkość liter nie ma znaczenia. Kropki i dopiski po znaku plus są zachowywane.
- Numer telefonu musi mieć co najmniej siedem cyfr. Spacje, nawiasy, kropki i łączniki są pomijane. Na przykład `+1 (202) 555-0142` odpowiada numerowi `+12025550142`. Znak plus na początku ma znaczenie. Narzędzie nigdy nie dodaje automatycznie numeru kierunkowego kraju. Pomija numery z numerem wewnętrznym lub dodatkowymi instrukcjami wybierania.
- Narzędzie sprawdza też dodatkowe adresy e-mail i numery telefonów. Samo zgodne imię i nazwisko nie wystarczy.

Domownicy mogą korzystać z jednego telefonu stacjonarnego, a współpracownicy ze wspólnej skrzynki pocztowej. W takich przypadkach zachowaj obie wizytówki. Wizytówka może wystąpić w kilku grupach. Jej numer oznacza pozycję w oryginalnym pliku. Pominięcie wizytówki dotyczy wszystkich grup.

## Co się dzieje z oryginalnymi kontaktami?

Początkowo kopia obejmuje wszystkie kontakty. Pobrany plik zawiera wszystkie zachowane wizytówki w pierwotnej kolejności, także kontakty bez dopasowań. Zdjęcia i pola niestandardowe pozostają przy swoich wizytówkach. Dane z pominiętych wizytówek nie trafiają do innych kontaktów. Zachowaj kopię zapasową i sprawdź nowy plik przed importem. Jeśli książka adresowa nadal zawiera oryginalne kontakty, import może utworzyć kolejne duplikaty.

Aby przejrzeć główne pola w arkuszu kalkulacyjnym, użyj [konwertera vCard i CSV](../vcard-csv-converter/).
