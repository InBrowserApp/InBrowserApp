## Jak wyodrębnić adresy e-mail z tekstu

Wklej wiersz odbiorców wiadomości, notatki ze spotkania lub komórki arkusza. Lista aktualizuje się podczas pisania. Nazwy, nawiasy ostrokątne i otaczające znaki interpunkcyjne są pomijane. Skopiuj adresy lub pobierz plik tekstowy z jednym adresem w wierszu.

Na przykład `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` zawiera trzy dopasowania. Przy włączonej opcji **Usuń duplikaty** lista zawiera dwa adresy w pierwotnej kolejności.

- `Ana@example.org`
- `sam+team@events.example.com`

## Które adresy są duplikatami?

W nazwach domen wielkość liter nie ma znaczenia, więc zachowany zostaje pierwszy zapis `Ana@example.org`. W części przed znakiem @ wielkość liter może mieć znaczenie. Ekstraktor traktuje `Ana@example.org`, `ana@example.org` i `Ana+work@example.org` osobno. Nie stosuje reguł dostawców dotyczących kropek ani znaczników z plusem. Wyłącz usuwanie duplikatów, aby zachować każde wystąpienie.

## Co rozpoznaje ekstraktor?

Wyszukuje typowe adresy e-mail ASCII z kropką w domenie, w tym subdomeny i znaczniki z plusem. Części lokalne w cudzysłowie, adresy spoza ASCII i zamaskowane formy takie jak `name [at] example.com` nie są obsługiwane. Sprawdź listę przed użyciem, zwłaszcza gdy źródło zawiera kod lub adresy URL.

Tekst pozostaje w przeglądarce. Narzędzie nie otwiera linków ani nie kontaktuje się z serwerami pocztowymi. Znalezienie adresu nie potwierdza istnienia skrzynki. Użyj [walidatora e-mail](/pl/tools/email-validator/), aby sprawdzić składnię jednego adresu.
