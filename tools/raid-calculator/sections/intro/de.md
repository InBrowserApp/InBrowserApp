## Wie viel Speicher bietet mein NAS?

Geben Sie die Anzahl der aktiven Laufwerke und die auf jedem angegebene Kapazität ein. Vier Laufwerke mit je 8 TB bieten beispielsweise **32 TB** Rohkapazität. Bei RAID 5 sind **24 TB** nutzbar (etwa **21,83 TiB**); ein Laufwerksausfall wird toleriert. RAID 6 und RAID 10 bieten jeweils **16 TB**, doch von diesen beiden Varianten übersteht nur RAID 6 garantiert den Ausfall beliebiger zwei Laufwerke.

## Wie RAID-Level die Kapazität nutzen

Bei **N** gleich großen Laufwerken der Größe **S** ist die Speichereffizienz die nutzbare Kapazität geteilt durch die Rohkapazität **N × S**.

- **RAID 0** verteilt Daten über die Laufwerke. Die gesamten **N × S** sind nutzbar; der Ausfall eines Laufwerks kann den Verbund zerstören.
- **RAID 1** speichert dieselben Daten auf jedem Laufwerk. Dieser Rechner nimmt eine Mehrfachspiegelung an: Sie erhalten **S** und können bis zu **N − 1** Laufwerke verlieren. Manche Controller unterstützen nur Spiegel mit zwei Laufwerken.
- **RAID 5** verwendet verteilte Parität im Umfang eines Laufwerks; es bleiben **(N − 1) × S**. **RAID 6** nutzt doppelte Parität und bietet **(N − 2) × S**.
- **RAID 10** verteilt Daten über gespiegelte Paare; es bleiben **N × S ÷ 2**. Der Ausfall beider Laufwerke eines Paars kann den Verbund zerstören.

## Warum zeigt mein System weniger Speicher an?

Laufwerkshersteller rechnen **1 TB** als eine Billion Byte. Ein **TiB** enthält **1.099.511.627.776 Byte**. Derselbe Speicher ergibt daher in TiB eine kleinere Zahl. Dateisystemmetadaten, Systempartitionen und Snapshots können den verfügbaren Speicher weiter verringern.

Prüfen Sie vor dem Kauf, welche Konfigurationen Ihr Gerät unterstützt. Unterschiedliche Laufwerksgrößen und herstellerspezifische Hybridverbünde können andere Ergebnisse liefern. RAID ersetzt kein separates Backup gegen versehentliches Löschen oder Ransomware. Mit dem [Übertragungszeitrechner](/tools/download-time-calculator/) schätzen Sie die Dauer eines Netzwerk-Backups.
