## Jak otworzyć plik GGUF online

Wybierz lokalny plik `.gguf`, upuść go w obszarze przeglądarki lub wypróbuj przykład. Przeglądarka odczytuje nagłówki plików GGUF w wersjach 2 i 3 oraz pokazuje zadeklarowaną architekturę, typ pliku i liczbę elementów tensorów. Odczytuje niewielkie fragmenty pliku w przeglądarce, dzięki czemu można sprawdzić model bez wczytywania jego wag do pamięci.

## Jak sprawdzić kwantyzację i kształty tensorów

Szukaj według nazw na karcie **Tensory**. Każdy wiersz pokazuje wymiary w kolejności GGUF i typ GGML tensora, na przykład `F16`, `Q4_K` lub `Q8_0`. Typ pliku opisuje zadeklarowaną kombinację typów kwantyzacji modelu. Poszczególne tensory mogą mieć różne typy. Jeśli model jest podzielony na części, w każdym pliku zobaczysz tensory i liczbę elementów danej części.

## Jak przeglądać metadane GGUF

Na karcie **Metadane** możesz wyszukać klucze, takie jak `general.architecture`, długość kontekstu lub ustawienia tokenizatora. Duże tablice metadanych, w tym słowniki tokenizatora, mają podaną liczbę elementów i krótki podgląd. Użyj tabel tensorów i metadanych, aby sprawdzić model przed otwarciem go w środowisku uruchomieniowym, takim jak llama.cpp lub Ollama.

[Specyfikacja formatu GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Przewodnik Hugging Face po GGUF](https://huggingface.co/docs/hub/gguf)
