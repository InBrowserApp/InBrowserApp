## Wann der exakte Fisher-Test sinnvoll ist

Mit diesem Test lassen sich zwei unabhängige Gruppen vergleichen, wenn jede Beobachtung eines von zwei Ergebnissen hat. Er funktioniert bei kleinen Häufigkeiten und auch bei Zellen mit null, bei denen die [Chi-Quadrat-Näherung](../chi-square-test-calculator/) unzuverlässig sein kann. Zähle jede Beobachtung einmal. Gepaarte Antworten derselben Personen vor und nach einer Änderung erfordern eine gepaarte Methode wie den McNemar-Test.

## Eine 2×2-Kontingenztafel eingeben

Angenommen, 1 von 10 Kunden in Gruppe A und 11 von 14 in Gruppe B haben ein Abonnement verlängert. Gib Verlängerungen unter **Ja** und Nichtverlängerungen unter **Nein** ein. Füge diese beiden Zeilen in eine beliebige Zelle ein oder lade das Beispiel.

```text
1   9
11  3
```

Das Stichproben-Odds-Ratio ist `(1 × 3) / (9 × 11)`, also etwa **0,0303**. Verglichen werden Odds, nicht die Prozentsätze der Verlängerungen. Ein Zähler von null ergibt 0, ein Nenner von null ergibt ∞. Es wird keine Korrektur hinzugefügt. Software, die einen bedingten Schätzer des Odds-Ratios ausgibt, kann einen anderen Wert liefern.

## Die p-Werte interpretieren

Bei festen Zeilen- und Spaltensummen folgt die Zahl der Verlängerungen in A unter der Annahme der Unabhängigkeit einer hypergeometrischen Verteilung. Der zweiseitige p-Wert summiert die Wahrscheinlichkeiten aller Tafeln, die höchstens so wahrscheinlich sind wie die beobachtete Tafel. Hier gilt **p ≈ 0,00275946**. Das spricht für einen Zusammenhang, zeigt aber nicht die Ursache des Unterschieds.

Verwende einen einseitigen Test nur, wenn du die Richtung vor Sichtung der Daten festgelegt hast. Für geringere Odds in A werden Tafeln mit höchstens einer Verlängerung in A gezählt, für höhere Odds solche mit mindestens einer. Beide Seiten enthalten die beobachtete Tafel. Für größere Experimente zur Messung der Conversion-Steigerung nutze den [A/B-Test-Rechner](../ab-test-significance-calculator/).
