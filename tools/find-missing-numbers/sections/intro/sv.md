## Hitta luckor i en kolumn med tal

Klistra in upp till 100 000 värden från Excel utan rubrik, i valfri ordning. Använd heltal från noll och uppåt med högst 30 siffror, utan prefix eller tusentalsavgränsare. Kommatecken skiljer värden åt, så skriv tusen som `1000`. Kontrollen går i steg om ett från och med det minsta till och med det största talet. **Start** och **Slut** kan utöka intervallet men inte utesluta några tal. Tomma fält bestäms av listan.

## Exempel med dubbla fakturanummer

I `0012, 0010, 0012, 0015` saknas `0011`, `0013`, `0014`. Den andra förekomsten av `0012` ignoreras. Välj `0009` som start för att även få med det numret. Inledande nollor bevaras om alla nummer är lika långa och minst ett har fyllts ut med nollor.

Kopiera ett nummer per rad eller gruppera tal i följd i intervall som `0013–0014`. Vid fler än 50 000 saknade tal sker detta automatiskt. Formatera målkolumnen som text innan du klistrar in för att bevara inledande nollor och långa nummer.

## Saknas det alltid en faktura?

Kontrollera underlagen. Ett nummer kan vara reserverat eller en faktura makulerad. Vid bokstäver eller avsiktliga hopp använder du [listjämföraren](../list-comparer/) med en fullständig referenslista. För andra fasta steg passar [kalkylatorn för talföljder](../sequence-calculator/).
