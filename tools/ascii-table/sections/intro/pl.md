## Jak czytać tabelę ASCII?

Ten sam znak znajdziesz, wpisując literę `A` lub jej kod w zapisie dziesiętnym `65`, szesnastkowym `0x41`, ósemkowym `0o101` albo binarnym `0b01000001`. Przy wyszukiwaniu pojedynczych liter wielkość ma znaczenie. Mała litera `a` ma kod 97. Cyfra `7` ma kod 55, a kod 7 oznacza znak BEL.

ASCII wykorzystuje siedem bitów. W kolumnie z zapisem binarnym na początku dodano zero, aby pokazać pełny bajt. Do dłuższych ciągów znaków użyj [konwertera tekstu na kod binarny](/pl/tools/text-to-binary-converter/).

## Tabulatory, spacje i końce wierszy

Kody 0–31 oraz 127 (DEL) oznaczają znaki niedrukowalne. Zakres znaków drukowalnych zaczyna się od spacji (32), a kończy na znaku `~` (126). Tabulator poziomy (HT) to jeden znak o kodzie 9, nawet jeśli wygląda jak kilka spacji.

W systemie Unix koniec wiersza oznacza znak LF (10). W plikach tekstowych systemu Windows często występują kolejno CR (13) i LF (10). W skopiowanych wierszach tabeli te znaki oraz spację zastępują widoczne skróty.

## Co oznaczają kody powyżej 127?

Nie ma jednej wspólnej tabeli rozszerzonego ASCII. W kodowaniu Windows-1252 bajt 0x80 oznacza symbol euro, a w UTF-8 ten sam symbol zajmuje trzy bajty (`E2 82 AC`). W UTF-8 wszystkie 128 znaków ASCII zachowują swoje pierwotne kody.
