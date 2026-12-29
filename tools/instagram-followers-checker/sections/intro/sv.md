## Så ser du vem som inte följer dig tillbaka på Instagram

Öppna **Kontocenter** i Instagram. Under **Din information och dina behörigheter** väljer du **Exportera din information**, skapar en export för din Instagram-profil och väljer att exportera till enheten. Välj **Följare och följer**, tidsintervallet **All tid** och formatet **JSON**. Ett kortare intervall kan utelämna äldre kopplingar. Menynamnen kan variera.

När nedladdningen är klar öppnar du ZIP-filen här. Du kan också packa upp den och välja `following.json` tillsammans med `followers_1.json` och alla ytterligare delar som `followers_2.json`. Leta i `connections/followers_and_following`. Använd filer från ett konto och en export. En saknad sista del kan inte upptäckas automatiskt.

## Vad betyder de tre grupperna?

Om du följer **alex** och **sam**, medan **sam** och **lee** följer dig, följer alex dig inte tillbaka, du följer inte lee tillbaka och du och sam följer varandra. Jämförelsen skiljer inte mellan stora och små bokstäver och räknar dubbletter en gång. Sök i en grupp och kopiera matchande namn, ett per rad.

## Kan jag se vem som har slutat följa mig?

En export visar ett enda tillfälle. Någon som saknas bland dina följare kanske aldrig har följt dig. För att kontrollera förändringar kan du jämföra två daterade listor med [listjämföraren](../list-comparer/). Ett ändrat användarnamn eller ett inaktiverat konto kan också förklara en skillnad.

Jämförelsen körs i webbläsaren och läser bara relevanta JSON-filer i ZIP-filen. Den loggar inte in på Instagram, kontaktar inte profiler och ändrar inte vilka du följer. Behandla nedladdade arkiv och kopierade listor som privata.
