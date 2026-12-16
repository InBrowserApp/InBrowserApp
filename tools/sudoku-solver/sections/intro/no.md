## Sjekk en sudoku uten å se løsningen

Velg en rute og skriv inn et tall med tallknappene på skjermen eller tastaturet. Flytt deg med piltastene og slett med rettetasten eller Delete. Velg **Sjekk oppgaven** for å se om den har nøyaktig én løsning. Tallene du har skrevet inn, blir stående.

Vil du ha et hint, velger du en tom rute og trykker på **Vis én rute**. Hvis ruten allerede er fylt ut, vises tallet i neste tomme rute. Velg **Løs sudoku** for å se hele løsningen. I begge tilfeller kan du gå tilbake til den opprinnelige oppgaven.

## Lim inn en oppgave som tekst

Bruk én linje med 81 tegn eller ni linjer med ni tegn i hver. Start øverst til venstre og les hver rad fra venstre mot høyre. Skriv `0` eller `.` for en tom rute. Mellomrom og linjeskift ignoreres. For eksempel gir `53..7....` og `530070000` samme første rad.

Når du laster inn brettet, erstatter det gjeldende oppgave. Du kan kopiere hele løsningen som ni linjer med tall.

## Hva betyr resultatet?

I vanlig sudoku skal hvert tall fra 1 til 9 stå nøyaktig én gang i hver rad, hver kolonne og hver boks på 3×3 ruter. Et tall som gjentas, bryter denne regelen direkte. Oppgaven kan også være uløselig uten synlige gjentakelser. Sammenlign i så fall tallene med originalen.

Har oppgaven én entydig løsning, finnes det bare ett tall for hver tomme rute som gir et gyldig, ferdig utfylt brett. Hvis flere løsninger er mulige, blir brettet stående uendret. Sjekk om du har glemt et av de oppgitte tallene.

Søket prøver ut mulige plasseringer og stopper når det finner en løsning til. En grense for søket hindrer at vanskelige oppgaver låser siden. Når grensen er nådd, er resultatet fortsatt uavklart. Sudokuløseren kjører i nettleseren og følger bare standardreglene. Den tar ikke hensyn til ekstra krav for diagonaler eller sumgrupper i killersudoku.
