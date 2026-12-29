## Eksport czatu WhatsAppa do Excela lub Arkuszy Google

Na Androidzie otwórz czat indywidualny lub grupowy, stuknij menu z trzema kropkami i wybierz **Więcej → Eksportuj czat**. Na iPhonie stuknij nazwę kontaktu lub grupy u góry czatu, a potem wybierz **Eksportuj czat**. Jeśli potrzebujesz tylko wiadomości, wybierz **Bez multimediów** i zapisz plik w miejscu, w którym łatwo go znajdziesz. Dokładną instrukcję znajdziesz w [Centrum pomocy WhatsAppa](https://faq.whatsapp.com/1180414079177245/).

Sprawdź podgląd i pobierz CSV. W Excelu wybierz **Dane → Z tekstu/CSV**, kodowanie UTF-8 i przecinek jako separator. W Arkuszach Google zaimportuj CSV jako plik. Importuj kolumny nadawcy i wiadomości jako tekst, aby zachować numery telefonów i początkowe zera.

## Co zawiera każdy wiersz

CSV ma cztery stałe nagłówki. Wiadomość od Alexa z 14 maja 2026 o 09:30 da następujące wartości.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Godziny są podawane według czasu lokalnego zapisanego w pliku. Opcja wyboru kolejności dnia i miesiąca pojawia się tylko wtedy, gdy nie da się jej ustalić na podstawie dat w pliku. Na przykład `04/05/2026` może oznaczać 4 maja lub 5 kwietnia. W takim przypadku przed pobraniem wybierz format używany w telefonie. Porównaj pierwsze wiersze z oryginalnym czatem.

Podziały wierszy w wiadomości pozostają w jednej komórce. Komunikaty systemowe bez nadawcy pozostawiają tę komórkę pustą. Tekst, który mógłby uruchomić formułę arkusza, otrzymuje na początku apostrof. Użyj [edytora CSV](../csv-editor/), aby sprawdzić wiersze lub [ukryć kolumny](../csv-column-redactor/) przed udostępnieniem.

## Jakie pliki można konwertować?

Przetwarzaj jedną wyeksportowaną rozmowę naraz. ZIP może zawierać multimedia, ale konwerter odczytuje tylko tekst czatu. Wzmianki o załącznikach pozostają tekstem. Nie otwiera zaszyfrowanych kopii zapasowych ani nie odzyskuje usuniętych wiadomości. Nietypowe formaty daty i godziny oraz wklejone nagłówki wiadomości mogą wpływać na grupowanie wierszy.

Konwersja odbywa się w przeglądarce. Pobrany plik może zawierać prywatne wiadomości i numery telefonów. Aby przeszukać rozmowę lub wydrukować fragment, otwórz [przeglądarkę czatów WhatsAppa](../whatsapp-chat-viewer/).
