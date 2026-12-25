## Hvor mye lagring får NAS-en min?

Skriv inn antall aktive disker og kapasiteten som står på hver av dem. Fire disker på 8 TB gir for eksempel **32 TB** råkapasitet. RAID 5 gir **24 TB** brukbar plass (omtrent **21,83 TiB**) og tåler én diskfeil. RAID 6 og RAID 10 gir begge **16 TB**, men av disse to er det bare RAID 6 som garantert tåler feil på to vilkårlige disker.

## Hvordan RAID-nivåer bruker kapasiteten

For **N** like store disker med størrelse **S** er lagringseffektiviteten brukbar kapasitet delt på råkapasiteten **N × S**.

- **RAID 0** fordeler data over diskene. Hele **N × S** er brukbart, men feil på én disk kan ødelegge arrayet.
- **RAID 1** lagrer de samme dataene på hver disk. Kalkulatoren antar ett flerveisspeil: du får **S** og kan miste opptil **N − 1** disker. Noen kontrollere støtter bare speil med to disker.
- **RAID 5** bruker distribuert paritet tilsvarende én disk og gir **(N − 1) × S**. **RAID 6** bruker dobbel paritet og gir **(N − 2) × S**.
- **RAID 10** fordeler data over speilpar og gir **N × S ÷ 2**. Hvis begge diskene i ett par svikter, kan arrayet bli ødelagt.

## Hvorfor viser systemet mindre plass?

Diskprodusenter regner **1 TB** som én billion byte. En **TiB** inneholder **1 099 511 627 776 byte**. Den samme plassen får derfor et lavere tall i TiB. Filsystemmetadata, systempartisjoner og øyeblikksbilder kan redusere tilgjengelig plass ytterligere.

Kontroller hvilke oppsett enheten støtter før du kjøper disker. Disker med ulik størrelse og produsentspesifikke hybridarrayer kan gi andre resultater. RAID erstatter ikke en separat sikkerhetskopi mot sletting eller løsepengevirus. Bruk [kalkulatoren for overføringstid](/tools/download-time-calculator/) til å anslå hvor lang tid en sikkerhetskopi over nettverket tar.
