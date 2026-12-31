## So lädst du deine Strava-Aktivitäten herunter

Öffne auf der Strava-Website **Einstellungen → Mein Konto**. Wähle unter „Konto herunterladen“ die Option **Start** und fordere dein Archiv an. Folge dem Link in der E-Mail, entpacke das Archiv und wähle im obersten Ordner die Datei `activities.csv` aus. Eine einzelne GPX-Datei oder eine Tabelle mit umbenannten Spalten funktioniert hier nicht.

Deine Datei wird in diesem Browser verarbeitet. Du musst dich hier weder anmelden noch dein Konto verknüpfen. Die Übersicht enthält keine Namen, Beschreibungen oder Routen deiner Aktivitäten. Prüfe die Zahlen und die Bezeichnungen der Aktivitätstypen, bevor du eine Kopie weitergibst.

## Jahre und Sportarten vergleichen

Wähle ein Jahr, um die Verteilung deiner Aktivitäten auf die Sportarten zu sehen. Wähle eine Sportart, um mehrere Jahre zu vergleichen. Mit beiden Filtern zusammen kannst du eine einzelne Lauf- oder Radsaison betrachten. Das Jahr stammt aus dem exportierten Datum, ohne Anpassung an eine andere Zeitzone. Jede Zeile zählt einmal, auch wenn zwei Zeilen dieselbe Trainingseinheit beschreiben.

Ein Lauf über 5 km und eine Radtour über 20 km ergeben zusammen 25 km, also etwa 15,53 Meilen. Wenn du nur Läufe auswählst, bleiben 5 km. Um eine einzelne aufgezeichnete Strecke anzusehen, öffne die zugehörige Datei im [FIT-Betrachter](../fit-viewer/).

## Welche Messwerte fließen in die Statistik ein?

Der Standardexport enthält zwei Distanzspalten. Das Tool verwendet die zweite Spalte mit den Meterangaben, damit die gerundeten Anzeigewerte das Ergebnis nicht verfälschen. Die Bewegungszeit (`hh:mm:ss`) zählt die Sekunden in Bewegung und lässt die von Strava erfassten Stopps aus. Die Höhenmeter summieren alle Anstiege, ohne Abstiege abzuziehen. Die Summen werden vor dem Runden in die gewählten Einheiten umgerechnet.

Zeilen ohne numerische Aktivitäts-ID, vierstellige Jahreszahl oder Aktivitätstyp werden übersprungen. Fehlende oder ungültige Messwerte entfallen nur bei der jeweiligen Summe. So kann ein Training auf der Stelle auch ohne Distanzangabe als Aktivität zählen. Für einen einzelnen Lauf kannst du mit dem [Lauftempo-Rechner](../running-pace-calculator/) aus Zeit und Distanz dein Tempo berechnen.
