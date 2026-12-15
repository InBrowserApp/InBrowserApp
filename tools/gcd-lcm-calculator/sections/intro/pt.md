## Como calcular o MDC e o MMC de vários números

Digite dois ou mais números inteiros ou cole uma coluna de uma planilha. Espaços, vírgulas e quebras de linha separam os valores. Por isso, para inserir mil e duzentos, digite `1200`. A calculadora atualiza os dois resultados enquanto você digita. Abra **Passo a passo** para ver como cada novo número afeta os cálculos.

Experimente com `12, 18, 24`. O máximo divisor comum (MDC) é **6** e o mínimo múltiplo comum (MMC) é **72**.

## Quando usar o MDC e quando usar o MMC?

**Formar grupos iguais.** Com 12 lápis, 18 adesivos e 24 cartões, você consegue montar no máximo 6 kits idênticos sem sobrar nada. Cada kit leva 2 lápis, 3 adesivos e 4 cartões. O MDC é o maior número que divide as três quantidades sem deixar resto.

**Descobrir quando os horários voltam a coincidir.** Três ônibus saem juntos e voltam a sair a cada 12, 18 e 24 minutos, respectivamente. A próxima saída dos três juntos será 72 minutos depois. O MMC de vários inteiros positivos é o menor múltiplo positivo que eles têm em comum. Ele também indica o menor denominador comum de frações como `1/12`, `1/18` e `1/24`. A [Calculadora de frações](/pt/tools/fraction-calculator/) soma duas frações por vez. Some as duas primeiras e depois adicione a terceira ao resultado. Você também pode simplificar a soma.

## Como funciona o cálculo

O algoritmo de Euclides usa os restos de divisões sucessivas para encontrar o MDC. Com 18 e 12, temos `18 = 1 × 12 + 6` e depois `12 = 2 × 6 + 0`. O último resto diferente de zero é 6. Para encontrar o MMC, divida um dos números por 6 e multiplique o quociente pelo outro. Assim, obtemos `12 ÷ 6 × 18 = 36`.

Ao incluir o próximo número, continue cada cálculo separadamente. O MDC de 6 e 24 continua sendo 6. Para obter o MMC de **36** e **24**, use o MDC desses dois números, que é 12. O resultado é `36 ÷ 12 × 24 = 72`.

## O que acontece com números negativos e com o zero?

A calculadora usa os valores absolutos. Assim, para `-12, 18`, o MDC é 6 e o MMC é 36. Se algum número for zero, o MMC será zero. O MDC de 0 e 18 é 18. Se todos os números forem zero, a calculadora retorna 0 para os dois resultados por convenção. O cálculo com números inteiros preserva todos os dígitos, mesmo quando você copia resultados muito grandes.
