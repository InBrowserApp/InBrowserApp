## Che cosa misura l’indice di Sharpe?

L’indice di Sharpe indica il rendimento di un investimento rispetto a un’alternativa priva di rischio per unità di volatilità. Confronta fondi usando le stesse date, valuta e riferimento privo di rischio. Se entrambi gli indici sono positivi, uno più alto indica un maggiore rendimento in eccesso per unità di rischio.

## Calcolo dai dati annuali

Sottrai il tasso annuo privo di rischio dal rendimento annuo medio aritmetico e dividi per la deviazione standard annua dei rendimenti. Per un fondo con rendimento medio del 12%, volatilità del 15% e tasso privo di rischio del 3%, l’indice è `(12 − 3) / 15 = 0.60`. Il risultato è adimensionale. Il [tasso annuo di crescita composto](../cagr-calculator/) misura la crescita composta e può differire dalla media aritmetica.

## Calcolo dai rendimenti mensili

Incolla una colonna di rendimenti percentuali mensili consecutivi, comprese le perdite e i mesi con rendimento zero. Usa rendimenti totali con distribuzioni reinvestite, non prezzi o saldi. Le righe vuote vengono ignorate: controlla che non manchino mesi. Tutti i calcoli avvengono nel browser.

Il calcolatore converte un tasso annuo effettivo privo di rischio costante nel tasso mensile equivalente calcolando la radice dodicesima di uno più il tasso decimale e sottraendo uno. Sottrae questo tasso mensile dal rendimento mensile medio, divide per la deviazione standard campionaria (con `n − 1`) e moltiplica per `√12` per annualizzare.

Con rendimenti mensili del 3%, −1% e 1% e un tasso privo di rischio pari a zero, la media è 1% e la deviazione standard campionaria è 2%. L’indice annualizzato è circa 1,732. Tre mesi illustrano il calcolo ma producono una stima molto incerta. La conversione con la radice quadrata presuppone rendimenti mensili non correlati e varianza stabile.

## L’indice di Sharpe può essere negativo?

Sì. Un indice negativo indica che l’investimento ha reso meno del riferimento privo di rischio. A parità di rendimento in eccesso negativo, una maggiore volatilità avvicina l’indice a zero: confronta separatamente rendimenti e rischi sottostanti. Con volatilità zero l’indice non è definito. Per misurare il tuo rendimento con versamenti e prelievi in date diverse, usa il [calcolatore XIRR](../xirr-calculator/).
