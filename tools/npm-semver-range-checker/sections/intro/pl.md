## Czy wersja spełnia wymagania zależności w npm?

Wpisz bez cudzysłowów zakres podany dla zależności lub zależności typu peer w pliku `package.json`. Wklej pełne numery wersji, każdy w osobnym wierszu. Na przykład zakres `^1.2.3` obejmuje `1.2.3` i `1.10.0`, ale wyklucza `2.0.0`. Spośród tych trzech wersji najwyższą pasującą jest `1.10.0`.

Narzędzie korzysta z biblioteki node-semver projektu npm i działa w przeglądarce. Sprawdza tylko podane wersje, w tym prywatne kompilacje. Nie łączy się z rejestrem npm ani nie przewiduje, którą wersję npm zainstaluje na podstawie pliku blokady zależności. Przy kopiowaniu pasujących wersji zachowuje ich pierwotną kolejność i metadane kompilacji. Jeśli dwie wersje mają takie samo pierwszeństwo według SemVer, wybiera pierwszą z listy.

## Jak czytać zakresy z daszkiem, tyldą i wieloma warunkami?

- **Daszek** pozwala zmieniać składniki numeru wersji na prawo od pierwszego niezerowego składnika. Na przykład zakres `^0.2.3` obejmuje `0.2.9`, ale wyklucza `0.3.0`.
- **Tylda** pozwala na aktualizacje typu patch, jeśli podano numer minor. Zakres `~1.2.3` kończy się przed wersją `1.3.0`.
- **Spacje** łączą warunki. W zakresie `>=1.2.0 <2.0.0` oba warunki muszą być spełnione. Aby podać alternatywy, użyj `||`, jak w przykładzie `1.x || 3.x`.
- **Łącznik** wyznacza zakres obejmujący obie wersje graniczne, jeśli podano ich pełne numery, jak w przykładzie `1.2.3 - 2.0.0`. Aby sprawdzić wszystkie wersje stabilne, użyj `*`.

## Dlaczego zakres wyklucza wydanie przedpremierowe?

npm domyślnie pomija wydania przedpremierowe. Zakres `>=1.2.3-beta.1 <2.0.0` obejmuje `1.2.3-beta.2`, ale pomija `1.3.0-beta.1`, ponieważ ma ono inny numer wersji bazowej. Górna granica rozwiniętego zakresu, np. `<2.0.0-0`, wyklucza nawet najwcześniejsze wydanie przedpremierowe następnej wersji głównej.

Metadane kompilacji, takie jak `+build.7`, nie wpływają na pierwszeństwo wersji. Tag taki jak `latest` nie jest numerem wersji. Aby przejrzeć manifest, otwórz [Formatter JSON](/pl/tools/json-formatter/). Aby porównać zależności w dwóch wykazach komponentów oprogramowania, użyj narzędzia [Porównywanie SBOM](/pl/tools/sbom-diff/).
