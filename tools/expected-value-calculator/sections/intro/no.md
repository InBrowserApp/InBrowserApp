## Hvordan beregner jeg forventningsverdien til en sannsynlighetsfordeling?

Skriv ett mulig utfall og sannsynligheten for det på hver linje. Du kan lime inn to kolonner fra et regneark uten overskrifter eller tusenskilletegn. Sett minustegn foran tap. Sannsynligheten `1/4` kan også skrives som `0,25` eller `25%`. Ta med prosenttegnet når du oppgir prosent.

Forventningsverdien **E(X) = Σ x · P(x)** er gjennomsnittet på lang sikt. Multipliser verdien av hvert utfall med sannsynligheten for utfallet og legg sammen bidragene. Gjennomsnittet trenger ikke være et mulig utfall av ett enkelt forsøk.

## Eksempel med én ukjent sannsynlighet

En markedsbod taper 20 på en rolig dag, tjener 10 på en vanlig dag og tjener 60 på en travel dag. Skriv inn disse tre linjene med `?` som plassholder for sannsynligheten for en travel dag.

```text
-20 25%
10 1/2
60 ?
```

De kjente sannsynlighetene har summen 0,75. Den ukjente sannsynligheten er dermed **0,25**, og bidragene blir −5, 5 og 15. Forventet daglig fortjeneste er **15**, selv om boden aldri tjener akkurat 15 på én dag.

## Hva forteller variansen og standardavviket?

Variansen er det vektede gjennomsnittet av de kvadrerte avvikene fra E(X), med sannsynlighetene som vekter. I eksemplet er **Var(X) = 825**. Standardavviket er kvadratroten av variansen og blir omtrent **28,72** i samme enhet som fortjenesten. To alternativer med samme forventningsverdi kan ha svært ulik spredning.

Kalkulatoren kontrollerer summen med nøyaktige brøker før resultatene avrundes for visning. Oppgi `1/3` tre ganger for tre like sannsynlige utfall. Tre ganger `0,333` gir bare 0,999. Har du relative vekter eller antall, kan du [beregne vektet gjennomsnitt](../weighted-average-calculator/). For normalfordeling, binomisk fordeling eller poissonfordeling kan du bruke [kalkulatoren for sannsynlighetsfordelinger](../probability-distribution-calculator/).
