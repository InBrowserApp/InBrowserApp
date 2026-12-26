## Jak sprawdzić numer telefonu

Wpisz jeden numer ze znakiem plus i numerem kierunkowym kraju. W przypadku numeru krajowego wybierz kraj lub region, w którym go przydzielono. Początkowy znak `+` ma pierwszeństwo przed tym wyborem. Aby znaleźć kilka numerów w wiadomości lub dokumencie, użyj [ekstraktora numerów telefonów](../phone-number-extractor/).

Na przykład wybierz Wielką Brytanię i wpisz `020 7946 0958`. Początkowe zero jest tu krajowym prefiksem wybierania. Ten sam numer w formacie międzynarodowym to `+44 20 7946 0958`. Wpisując numer krajowy, zachowaj oryginalne cyfry. W niektórych krajach, w tym we Włoszech, początkowe zero może być częścią numeru międzynarodowego.

## Który format skopiować?

- **E.164** używa znaku plus i maksymalnie 15 cyfr, w tym numeru kierunkowego kraju. W tym przykładzie zapisz `+442079460958` w bazie kontaktów. Użyj pola tekstowego, aby zachować znak plus.
- Formaty **międzynarodowy** i **krajowy** używają typowych odstępów i znaków interpunkcyjnych do wyświetlania. Format krajowy zakłada, że odbiorca zna region.
- **Łącze telefoniczne** podaje URI do strony internetowej lub [vCard](../vcard-generator/). Wpisz `+1 202 555 0148 ext. 23`, aby otrzymać `tel:+12025550148;ext=23`. Numer wewnętrzny jest podany oddzielnie od numeru podstawowego i nie wchodzi w skład E.164.

## Co oznacza prawidłowy wynik?

Sama możliwa długość nie wystarcza. Narzędzie korzysta z reguł numeracji libphonenumber-js, aby sprawdzić także cyfry. Nowo wprowadzony zakres może być pominięty do czasu aktualizacji tych reguł. Krótkie numery usługowe i numery alarmowe nie są objęte tą kontrolą.

Numer pozostaje w przeglądarce. Nie jest wykonywane połączenie ani wysyłana wiadomość. Zgodność nie dowodzi, że numer ma właściciela ani że można na niego dzwonić lub wysyłać SMS-y.
