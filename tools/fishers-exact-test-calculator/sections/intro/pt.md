## Quando usar o teste exato de Fisher

Use este teste para comparar dois grupos independentes quando cada observação tem um de dois resultados. Funciona com frequências pequenas, incluindo células com zero, em que a [aproximação do qui-quadrado](../chi-square-test-calculator/) pode não ser fiável. Conte cada observação uma vez. Respostas emparelhadas das mesmas pessoas antes e depois de uma alteração requerem um método para dados emparelhados, como o teste de McNemar.

## Como introduzir uma tabela de contingência 2×2

Suponha que 1 de 10 clientes do grupo A renovou uma subscrição, em comparação com 11 de 14 no grupo B. Introduza as renovações em **Sim** e as não renovações em **Não**. Cole estas duas linhas em qualquer célula ou carregue o exemplo.

```text
1   9
11  3
```

A razão de chances amostral é `(1 × 3) / (9 × 11)`, cerca de **0,0303**. Compara chances, não as percentagens de renovação. Um numerador igual a zero dá 0 e um denominador igual a zero dá ∞. Não é adicionada qualquer correção. Um programa que apresente uma estimativa condicional da razão de chances pode dar um valor diferente.

## Como interpretar os valores p

Com os totais das linhas e colunas fixos, o número de renovações em A segue uma distribuição hipergeométrica sob a hipótese de independência. O valor p bilateral soma as probabilidades de todas as tabelas tão prováveis como a observada ou menos prováveis. Aqui **p ≈ 0,00275946**. Isto indica uma associação, mas não mostra a causa da diferença.

Use um teste unilateral apenas se tiver escolhido a direção antes de ver os dados. Para chances menores em A, conte as tabelas com no máximo uma renovação em A; para chances maiores, as que têm pelo menos uma. Ambas as caudas incluem a tabela observada. Para experiências maiores cujo objetivo seja medir o aumento da conversão, experimente a [calculadora de testes A/B](../ab-test-significance-calculator/).
