## Så beräknar du en korrelationsmatris

Kopiera kolumner från ett kalkylblad med namnen på första raden. Varje rad ska motsvara en observation, exempelvis försäljning och väder samma dag. Utelämna datum, ID:n och andra etiketter. Saknas rubriker kan du avmarkera alternativet för första raden för att använda A, B, C och så vidare. Vid decimalkomma använder du tabbar eller semikolon mellan kolumnerna.

Läs av cellen där två variabler möts. Under de sex dagarna i exemplet är Pearsonkorrelationen mellan temperatur och försäljning av kalla drycker cirka **0,951**. För varma drycker är den **−0,922**. Matrisen är symmetrisk och diagonalen jämför varje kolumn med sig själv.

## Pearson eller Spearman?

**Pearsons r** mäter linjära samband. Summan av de parvisa produkterna av avvikelserna från respektive medelvärde delas med kvadratroten ur produkten av de två summorna av kvadrerade avvikelser. Ett enda extremvärde kan påverka resultatet avsevärt. Granska parets spridningsdiagram i [kalkylatorn för linjär regression](../linear-regression-calculator/).

**Spearmans ρ** mäter hur konsekvent den ena variabeln ökar eller minskar när den andra ökar. Pearsons formel tillämpas på rangtalen. Lika värden får sin genomsnittliga rang. Vid jämförelsen med försäljning av kalla drycker får båda dagarna med 22 grader rang 4,5.

## Vad betyder färgerna och stickprovsstorlekarna?

Värden nära +1 visar ett starkt positivt samband och värden nära −1 ett starkt negativt. Noll kan dölja ett kurvlinjärt samband. Korrelation i sig bevisar inget orsakssamband.

Varje cell använder bara rader där båda värdena finns. Rangtalen beräknas på nytt för dessa rader. Ett besökarantal saknas, vilket ger fem observationer för berörda par. Med bara två observationer där båda variablerna varierar blir koefficienten alltid +1 eller −1. Kontrollera därför **n**. Korrelationen med en konstant kolumn är odefinierad.

Kopiera koefficienterna till ett kalkylblad eller ladda ner CSV-filen. Kolumnnamnen följer med och odefinierade värden lämnas tomma. För att jämföra spridningen kan du [skapa ett lådagram](../box-plot-maker/).
