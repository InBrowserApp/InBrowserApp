## Eine HDF5-Datei öffnen

Wählen Sie **HDF5-Datei öffnen** oder ziehen Sie eine `.h5`- oder `.hdf5`-Datei auf den Betrachter. HDF5 speichert wissenschaftliche und technische Daten in einer Hierarchie aus Gruppen und Datensätzen. Klappen Sie unter **Dateiinhalt** eine Gruppe auf, um ihre Datensätze zu finden, oder wählen Sie die Wurzelgruppe, um die Attribute der Datei zu untersuchen.

## Datensatzattribute und Array-Ausschnitte lesen

Wählen Sie einen Datensatz, um seinen Datentyp und seine Form zu sehen. Unter **Attribute** finden Sie Metadaten wie Einheiten, Bezeichnungen und Beschreibungen neben den gespeicherten Werten. Die Registerkarte **Daten** zeigt einen kleinen Bereich des Arrays. Geben Sie bei Arrays mit drei oder mehr Dimensionen für jede führende Achse einen Index ein und wählen Sie mit **Erste Zeile** und **Erste Spalte** einen Bereich in den letzten beiden Dimensionen. Wählen Sie **Ausschnitt lesen**, um die Tabelle zu aktualisieren. Indizes beginnen bei null.

## Ihre Datei lokal durchsuchen

Der Betrachter läuft in einem Browser-Worker und liest die ausgewählten Teile Ihrer Datei auf Ihrem Gerät. Er kann typische numerische Daten, Textdaten und zusammengesetzte Daten in HDF5 lesen, einschließlich gzip-komprimierter Datensätze. Links auf andere Dateien zeigen ihre Ziele an. Bei Datensätzen, die einen zusätzlichen Filter oder Daten aus einer anderen Datei benötigen, werden möglicherweise nur Metadaten angezeigt.
