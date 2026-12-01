## Skopiuj oryginalne nagłówki wiadomości e-mail

Otwórz źródło wiadomości i skopiuj pełne nagłówki lub otwórz zapisany plik EML. W Gmailu wybierz **Pokaż oryginał** z menu Więcej danej wiadomości. Outlook udostępnia nagłówki internetowe w szczegółach wiadomości. Analizator używa sekcji nagłówków i przetwarza ją lokalnie w przeglądarce. Zobacz instrukcje dla [Gmaila](https://support.google.com/mail/answer/29436?hl=en) i [Outlooka](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Prześledź trasę wiadomości SMTP

Serwery pocztowe dodają nagłówek `Received` na górze wiadomości, gdy ją przyjmują. Oś czasu odwraca kolejność tych pól, aby najstarszy zarejestrowany etap był pierwszy. Przy każdym etapie widać serwer wysyłający i odbierający, protokół, jeśli podano, oraz zarejestrowany czas w UTC. Otwórz **Nagłówek Received**, aby porównać odczytane dane z oryginalnym polem. Zobacz [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) i [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Jak interpretować opóźnienia między etapami

Opóźnienie to różnica między czasami zarejestrowanymi na dwóch kolejnych etapach. W przykładzie serwery wysyłający i odbierający rejestrują wiadomość w odstępie 42 sekund. Brak znaczników czasu pozostawia luki na osi. Jeśli zapisany czas jest wcześniejszy niż na poprzednim etapie, sprawdź, czy zegary serwerów są zsynchronizowane. Nagłówki opisują trasę zapisaną w tej kopii wiadomości. Sprawdź dzienniki dostawcy poczty, aby potwierdzić, gdzie wystąpiło opóźnienie lub czy wiadomość dotarła do skrzynki odbiorczej.
