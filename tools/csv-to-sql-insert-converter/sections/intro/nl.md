## CSV-rijen omzetten in SQL INSERT-instructies

Plak je gegevens of open een lokaal CSV- of TSV-bestand met UTF-8-codering. Kies SQLite of PostgreSQL, vul de doeltabel in en selecteer **SQL genereren**. De converter herkent komma’s, puntkomma’s en tabs. Kies zelf het scheidingsteken als de automatische detectie een ander teken kiest. Bekijk de gegenereerde `INSERT`-instructies, kopieer ze of download een `.sql`-bestand. Het omzetten gebeurt in je browser.

## Aansluiten op een bestaande databasetabel

Voer de tabelnaam in zoals die in je database staat. Geef eventueel het schema op waartoe de tabel behoort, bijvoorbeeld `public` in PostgreSQL. Als de eerste rij van de CSV kolomnamen bevat, bepalen die namen in welke kolom elk veld terechtkomt. Schakel die optie uit voor een bestand zonder kolomkoppen en zet de velden in de kolomvolgorde van de doeltabel. Elk gegevensrecord moet evenveel velden bevatten.

## Tekstwaarden behouden en lege velden verwerken

De converter zet elk veld tussen enkele aanhalingstekens en voegt waar nodig escapetekens toe. Dat geldt ook voor waarden als `0012`, namen als `O'Connor` en tekst met regeleinden. De gegevenstypen van de doelkolommen bepalen hoe de database die waarden opslaat. In een tekstkolom behoudt `0012` de voorloopnullen. Lege velden worden standaard lege tekenreeksen. Zet **Lege velden als NULL invoegen** aan om in plaats daarvan de SQL-waarde `NULL` in te voegen.
