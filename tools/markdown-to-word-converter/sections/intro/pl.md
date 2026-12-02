## Jak przekonwertować Markdown na dokument Word

Wklej Markdown do edytora lub wybierz **Otwórz plik Markdown**, aby wczytać plik w kodowaniu UTF-8 z rozszerzeniem `.md`, `.markdown`, `.mdown` lub `.txt`. Możesz zmienić tekst źródłowy przed wybraniem opcji **Pobierz DOCX**. Aby kontynuować edycję, otwórz pobrany plik w Microsoft Word, LibreOffice Writer lub Dokumentach Google. Wybierz **Wypróbuj przykład**, aby zobaczyć krótką notatkę projektową z listą i tabelą zapisaną w Markdown.

## Co zachowuje plik DOCX

Nagłówki Markdown stają się nagłówkami Worda, więc możesz przechodzić między sekcjami lub utworzyć spis treści w programie Word. Listy, cytaty, linki, pogrubienia, kursywa, wydzielone bloki kodu i tabele w stylu GitHuba pozostają edytowalne. Na przykład `## Notatki ze spotkania` staje się nagłówkiem drugiego poziomu, a `**Zadanie do wykonania**` jest pogrubione. Word stosuje własny układ strony i typografię.

Obrazy PNG, JPEG, GIF i BMP zakodowane w Base64 można osadzić bezpośrednio w pliku DOCX. Obrazy wskazane za pomocą ścieżki względnej lub adresu zewnętrznego są zastępowane tekstem alternatywnym z Markdown, jeśli go podano. Kod HTML pozostaje zwykłym tekstem. Rozszerzenia takie jak diagramy Mermaid i równania LaTeX pozostają w postaci tekstu źródłowego.

## Praca z Markdown i Wordem

Konwerter tworzy plik DOCX w przeglądarce. Tekst jest przetwarzany lokalnie, a zewnętrzne obrazy nie są pobierane. Użyj [podglądu Markdown](../markdown-previewer/), aby sprawdzić tekst źródłowy, lub [konwertera DOCX na Markdown](../docx-to-markdown-converter/), aby zacząć od istniejącego dokumentu Word.
