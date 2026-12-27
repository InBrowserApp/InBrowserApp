## Abrir um extrato MT940 no Excel

Escolha um extrato bancário SWIFT MT940 em texto simples, geralmente salvo como `.sta`, `.mt940` ou `.txt`. Confira a prévia e baixe o CSV. A conversão ocorre no navegador. Use UTF-8 quando disponível. Se a ferramenta detectar outra codificação, ela tenta Windows-1252. Compare nomes e acentos com o original.

No Excel, importe o CSV como UTF-8 com vírgula como delimitador. Defina contas, datas e referências como **Texto** para preservar zeros iniciais. Os valores usam ponto decimal. Filtre por conta e moeda antes de somá-los.

## Como ler as transações

Cada lançamento `:61:` gera uma linha. Da perspectiva do titular, um débito `D12,50` vira **-12.50** e um crédito `C25,00` vira **25.00**. Um débito estornado (`RD`) é positivo e um crédito estornado (`RC`) é negativo. Os saldos inicial e final são excluídos.

- `:25:` identifica a conta. O saldo inicial fornece a moeda do extrato.
- A data-valor permanece no formato **YYMMDD**. A data de lançamento opcional permanece em **MMDD**. O arquivo não especifica o século.
- O CSV mantém o código da transação, referências e eventuais detalhes `:86:`. Códigos específicos do banco nesses detalhes permanecem como texto. Um apóstrofo inicial pode proteger texto semelhante a fórmula de planilha.

## Quais arquivos são compatíveis?

Use extratos completos com saldos iniciais `:60F:` ou `:60M:` e saldos finais `:62F:` ou `:62M:`. O limite é de 8 MiB e 50.000 transações. Este conversor não concilia saldos nem processa relatórios intradiários MT942. Guarde o extrato original para conferência.

Para extratos XML ISO 20022, use [CAMT.053 para CSV](/pt/tools/camt-to-csv-converter/). Para criar uma pasta de trabalho, use [CSV para XLSX](/pt/tools/csv-to-xlsx-converter/).
