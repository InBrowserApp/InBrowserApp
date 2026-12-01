## Utwórz rekord TXT dla DMARC

Wpisz domenę używaną w adresach nadawcy w polu Od, wybierz zasadę i dodaj ewentualne skrzynki pocztowe, na które mają trafiać raporty zbiorcze. Generator aktualizuje rekord DNS na bieżąco. Skopiuj osobno nazwę i wartość do rekordu TXT u dostawcy DNS. Dla `example.com` pełna nazwa to `_dmarc.example.com`. Jeśli dostawca automatycznie dodaje nazwę strefy, wpisz tylko `_dmarc`. Jeśli rekord DMARC jest już opublikowany, zaktualizuj go.

## Wybierz zasadę DMARC

Zacznij od `p=none`, aby sprawdzić, którzy nadawcy przechodzą kontrolę DMARC. Podanie adresu do raportów zbiorczych dodaje znacznik `rua`. Przykładowy rekord prosi o raporty bez kierowania wiadomości do kwarantanny ani ich odrzucania.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Przejrzyj raporty i upewnij się, że uprawnieni nadawcy przechodzą kontrolę dzięki zgodności domeny SPF lub DKIM. `p=quarantine` prosi odbiorców, aby traktowali wiadomości, które nie przejdą kontroli, jako podejrzane. `p=reject` prosi o ich odrzucanie i zwykle sprawdza się w domenach, w których nadawcy są ściśle kontrolowani. Odbiorcy stosują własne zasady dostarczania poczty. Ustawienia zaawansowane pozwalają wybrać osobną zasadę dla subdomen lub wymagać dokładnej zgodności domeny DKIM albo SPF.

## Opublikuj i zweryfikuj rekord

Zapisz rekord TXT u dostawcy DNS, a po rozpropagowaniu zmiany sprawdź jego pełną nazwę w DNS. Jeśli adres do raportów zbiorczych należy do domeny innej organizacji, może być konieczne, by administrator domeny odbiorcy zezwolił na przyjmowanie raportów. Generator tworzy rekord w przeglądarce. Publikacja, weryfikacja DNS i odbiór raportów odbywają się za pośrednictwem dostawców DNS i poczty. Zobacz [RFC 9989 o zasadach DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) i [RFC 9990 o raportach zbiorczych](https://www.rfc-editor.org/rfc/rfc9990.html).
