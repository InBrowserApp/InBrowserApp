## Hur mycket lagring får min NAS?

Ange antalet aktiva diskar och kapaciteten som står på varje disk. Fyra diskar på 8 TB ger till exempel **32 TB** råkapacitet. RAID 5 ger **24 TB** användbart utrymme (cirka **21,83 TiB**) och tål ett diskfel. RAID 6 och RAID 10 ger båda **16 TB**, men av dessa två klarar bara RAID 6 att vilka två diskar som helst går sönder.

## Hur RAID-nivåer använder kapaciteten

För **N** lika stora diskar med storleken **S** är lagringseffektiviteten den användbara kapaciteten delad med råkapaciteten **N × S**.

- **RAID 0** fördelar data över diskarna. Hela **N × S** är användbart, men ett diskfel kan förstöra arrayen.
- **RAID 1** lagrar samma data på varje disk. Kalkylatorn antar en flervägsspegel: du får **S** och kan förlora upp till **N − 1** diskar. Vissa styrenheter stöder bara speglar med två diskar.
- **RAID 5** använder distribuerad paritet motsvarande en disk och lämnar **(N − 1) × S**. **RAID 6** använder dubbel paritet och lämnar **(N − 2) × S**.
- **RAID 10** fördelar data över speglade par och lämnar **N × S ÷ 2**. Om båda diskarna i ett par går sönder kan arrayen förstöras.

## Varför visar systemet mindre utrymme?

Disktillverkare räknar **1 TB** som en biljon byte. En **TiB** innehåller **1 099 511 627 776 byte**. Samma utrymme får därför ett lägre tal i TiB. Filsystemets metadata, systempartitioner och ögonblicksbilder kan minska det tillgängliga utrymmet ytterligare.

Kontrollera vilka konfigurationer enheten stöder innan du köper diskar. Diskar av olika storlek och tillverkarspecifika hybridarrayer kan ge andra resultat. RAID ersätter inte en separat säkerhetskopia mot radering eller utpressningsprogram. Använd [kalkylatorn för överföringstid](/tools/download-time-calculator/) för att uppskatta hur lång tid en nätverkssäkerhetskopia tar.
