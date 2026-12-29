## Jak przekonwertować eksport Claude na Markdown

W Claude w przeglądarce lub aplikacji komputerowej otwórz **Ustawienia → Prywatność** i poproś o eksport danych. Gdy będzie gotowy, pobierz plik ZIP z wiadomości e-mail. Otwórz go tutaj albo rozpakuj i wybierz tylko `conversations.json`. Dziennik sesji Claude Code i link do udostępnionej rozmowy mają inny format.

Jeśli pobrany został tylko plik `manifest.json`, skorzystaj z zawartych w nim linków do archiwów ZIP. Otwórz każde archiwum osobno i rozpakuj notatki do oddzielnych folderów, aby uniknąć nadpisania plików o tej samej nazwie.

Wyszukaj tytuł, wybierz rozmowę i skopiuj jej Markdown lub zapisz pojedynczy plik **.md**. Pobrany ZIP zawiera wszystkie czytelne rozmowy, nawet podczas wyszukiwania. Ponumerowane nazwy plików rozdzielają rozmowy o tych samych tytułach. Aby użyć notatek w Obsidianie, rozpakuj ZIP do folderu w swoim sejfie.

## Co zawiera każda notatka?

Rozmowa o nazwie „Plan ogrodu” zaczyna się od `# Plan ogrodu`. Twoje wiadomości i odpowiedzi Claude pojawiają się pod osobnymi nagłówkami w kolejności zapisanej w eksporcie. Listy, podziały wierszy i wydzielone bloki kodu w wiadomościach są zachowywane. Jeśli eksport zawiera kilka wersji odpowiedzi, mogą pojawić się razem. Konwerter nie odtwarza wybranej gałęzi.

Bloki tekstu mają pierwszeństwo przed starszym polem zwykłego tekstu, aby odpowiedź się nie powtarzała. Rozmowy bez czytelnych wiadomości są pomijane. Zachowaj oryginalny eksport, jeśli potrzebujesz załączników, obrazów, działań narzędzi lub innych danych poza transkrypcją tekstową.

## Prywatność i limity plików

Przetwarzanie odbywa się w tej przeglądarce. Podgląd pokazuje Markdown jako zwykły tekst i nie ładuje obrazów z linków. Inna aplikacja może otwierać zewnętrzne linki lub renderować osadzony HTML. Przed importem lub udostępnieniem notatki sprawdź dane prywatne i linki.

Limit wynosi **64 MiB dla rozpakowanego pliku JSON** i **10 000 rozmów**. W razie potrzeby użyj [przeglądarki archiwów](../archive-viewer/), aby znaleźć JSON. Do eksportu OpenAI użyj narzędzia [ChatGPT do Markdown](../chatgpt-to-markdown/). Aby wydrukować zapisaną notatkę, wypróbuj [Markdown do PDF](../markdown-to-pdf-converter/).
