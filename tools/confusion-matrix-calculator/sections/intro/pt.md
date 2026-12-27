## Como ler a matriz de confusão

A classe positiva é a que você quer detectar, como spam. E-mails comuns são negativos. As linhas mostram as classes reais e as colunas, as previsões. Informe as **contagens** de um único limiar e use 0 para resultados ausentes.

De 200 mensagens, o filtro entregou corretamente 90 comuns (TN) e identificou 80 spams (TP). Marcou 10 comuns por engano (FP) e deixou passar 20 spams (FN).

Se as previsões estiverem nas linhas, transponha a tabela. Com a classe negativa primeiro, a linha superior é `TN, FP` e a inferior é `FN, TP`. Confira a ordem das classes antes de copiar do scikit-learn.

## Precisão, recall e F1

- A **precisão** mostra quantas mensagens marcadas eram spam. `TP / (TP + FP)` dá 80 de 90, ou **88,89%**.
- O **recall** (sensibilidade) mostra quanto spam foi detectado. `TP / (TP + FN)` dá 80 de 100, ou **80%**.
- **F1** é a média harmônica da precisão e do recall quando ambos são positivos. Com as contagens, `2 × TP / (2 × TP + FP + FN)` dá **84,21%**.

Priorize a precisão se bloquear mensagens importantes sair caro e o recall se o problema for deixar passar spam. Compare limiares com uma matriz por limiar.

## Quando a acurácia engana

A acurácia é a fração de acertos `(TP + TN) / total`. Se apenas 1% for spam, entregar tudo dá 99% de acurácia sem detectar nenhum spam.

A especificidade é `TN / (TN + FP)` e a taxa de falsos positivos é `FP / (TN + FP)`. A acurácia balanceada tira a média da especificidade e do recall, com peso igual para as classes. Veja o efeito da taxa base na precisão com a [calculadora do teorema de Bayes](../bayes-theorem-calculator/).

O traço indica denominador zero. Sem previsões positivas, a precisão fica indefinida. Nesse caso, se houver positivos reais, recall e F1 valem zero. A acurácia balanceada exige ao menos um caso real de cada classe.
