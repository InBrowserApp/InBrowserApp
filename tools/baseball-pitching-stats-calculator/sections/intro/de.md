## Gepitchte Innings lesen

Verwende die IP-Spalte im Spielbericht für Baseball oder Softball. Jedes Out zählt als ein Drittel Inning. `5.2` steht für fünf volle Innings und zwei Outs, also **17 Outs**. Gib `0.1` für ein Out und `0.2` für zwei ein. Drei Outs beenden das Inning, daher folgt auf `5.2` nach dem nächsten Out `6.0`.

Addiere für mehrere Spiele zuerst die Outs. `5.2` und `1.2` ergeben beispielsweise 22 Outs, notiert als `7.1`. Addiere auch die übrigen Werte derselben Spiele und berechne die Statistiken aus den Summen. Ein Mittelwert aus den ERA einzelner Spiele gewichtet kurze Einsätze zu stark.

## ERA und WHIP berechnen

Für die **ERA** verwende die Earned Runs (ER) aus dem offiziellen Spielbericht. Die gesamten Runs (R) können auch Unearned Runs enthalten. Multipliziere ER mit der Inning-Basis der Liga und teile durch die gepitchten Innings. Bei 2 Earned Runs in 17 Outs beträgt die ERA auf neun Innings `2 × 9 × 3 / 17 = 3.18`. Wähle sieben oder sechs, wenn deine Liga diese Basis nutzt, auch wenn das Spiel länger dauerte oder früh endete.

Für den **WHIP** addiere Walks (BB) und zugelassene Hits (H) und teile durch die gepitchten Innings. Zähle absichtliche Walks mit und getroffene Batter nicht. Vier Hits und zwei Walks in 17 Outs ergeben `(4 + 2) × 3 / 17 = 1.059`. Beide Werte sind nötig. Gib null ein, wenn der Pitcher keine zugelassen hat.

## Weitere Pitching-Werte lesen

K/9, BB/9 und H/9 zeigen Strikeouts, Walks und zugelassene Hits pro neun Innings, unabhängig von der ERA-Einstellung. Sieben Strikeouts in 17 Outs ergeben **11.12 K/9**. K/BB teilt Strikeouts durch Walks, sieben Strikeouts und zwei Walks ergeben also 3.50. Ein Strich zeigt einen fehlenden Wert oder einen Divisor von null an.

Runde erst am Ende. WHIP wird auf drei Dezimalstellen gerundet, die übrigen Werte auf zwei. Bei Gleichstand wird aufgerundet, etwa 1.125 auf 1.13. Für K/BB sind nur K und BB nötig, auch wenn IP leer oder null ist.

Nutze den [Batting-Statistik-Rechner](/de/tools/baseball-batting-stats-calculator/) für die Schlagseite des Spielberichts oder die [Online-Anzeigetafel](/de/tools/online-scoreboard/) für den Spielstand während eines Spiels.
