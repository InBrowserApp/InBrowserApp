## Hur sannolik är en verklig defekt efter en varning?

Anta att 1% av delarna är defekta. En skanner flaggar 90% av de defekta och 5% av de felfria delarna. Bland 10 000 delar förväntas 90 riktiga varningar från 100 defekta delar och 495 falska varningar från 9 900 felfria. Bara 90 av de 585 flaggade delarna är defekta, cirka 15,38%. Även en liten andel falskt positiva spelar roll när felfria delar är mycket vanligare.

## Ange de tre sannolikheterna

Använd basfrekvensen i den testade populationen som förhandssannolikhet. Andelen sant positiva kallas även sensitivitet. Om specificiteten är känd, subtrahera den från 100% för att få andelen falskt positiva. Exempelvis innebär 95% specificitet 5% falskt positiva bland felfria delar.

## Bayes sats

Låt `A` betyda en defekt och `B` en varning. Sannolikheten för en varning är `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Dividera sannolikheten för både defekt och varning med totalen för att få den efterföljande sannolikheten: `P(A|B) = P(A) × P(B|A) / P(B)`.

Om en varning är omöjlig är den efterföljande sannolikheten odefinierad. Förväntade antal kan vara bråktal. För att uppskatta chansen för ett visst antal varningar vid oberoende kontroller med samma varningssannolikhet, använd binomialalternativet i [sannolikhetsfördelningskalkylatorn](../probability-distribution-calculator/).
