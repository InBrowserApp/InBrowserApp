## Jak usunąć wszystkie wyniki z notatnika Jupyter

Wybierz plik `.ipynb` w kodowaniu UTF-8 i formacie notatnika 4. Pobierz oczyszczoną kopię i otwórz ją w JupyterLab lub VS Code. Oryginalny plik pozostanie bez zmian. Kopię możesz też sprawdzić w [przeglądarce notatników](../notebook-viewer/).

Jeśli na przykład komórka wypisuje dziennik i wyświetla wykres, oba wyniki znikną. Kod, który je utworzył, pozostanie na miejscu. Uruchom komórkę ponownie w odpowiednim środowisku, aby odtworzyć wyniki. Usunięcie dużych osadzonych wykresów może zmniejszyć notatnik i ułatwić przegląd zmian kodu w Git.

## Co zmienia się w pliku?

Każda komórka kodu otrzymuje pustą listę `outputs` i wartość null dla `execution_count`. Usuwa to zapisane wyniki, w tym ślady błędów, również w zwiniętych komórkach. Narzędzie usuwa też `metadata.widgets` z notatnika, aby zapisane dane interaktywnych widżetów nie znalazły się w kopii.

Kolejność komórek, identyfikatory, tekst źródłowy, załączniki i pozostałe metadane zostają zachowane. Przed udostępnieniem sprawdź je pod kątem sekretów i danych osobowych. Usunięcie wyników nie usuwa historii Git. Jeśli potrzebujesz raportu z widocznymi wykresami, [wyeksportuj oryginalny notatnik do PDF](../ipynb-to-pdf-converter/).
