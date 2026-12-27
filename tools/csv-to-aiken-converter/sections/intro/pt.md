## Importar perguntas de planilha para o Moodle

Use o [formato Aiken](https://docs.moodle.org/en/Aiken_format) para perguntas de múltipla escolha com uma resposta correta. Cole as células do Excel ou Google Sheets, incluindo o cabeçalho, ou abra um arquivo CSV ou TSV UTF-8. As perguntas e respostas permanecem neste navegador.

1. Use o cabeçalho literal `Question,A,B,C,Answer`. Mantenha o primeiro e o último rótulo em inglês. Use de 2 a 26 colunas consecutivas de alternativas a partir de `A`.
2. Coloque uma pergunta por linha e a letra correta em `Answer`. Deixe as alternativas não usadas vazias à direita, antes da resposta.
3. Confira a prévia e baixe o TXT. No banco de questões do Moodle, escolha **Importar**, selecione **Formato Aiken**, envie o arquivo e confira as respostas antes do questionário.

## Como uma linha se torna uma pergunta

Com o cabeçalho acima, `Quanto é 6 × 7?,42,36,,A` deixa C vazio. O Moodle relaciona a letra à ordem no arquivo, mesmo que as alternativas sejam embaralhadas depois.

```text
Quanto é 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Corrigir erros comuns de importação

- Separe as colunas com vírgulas, tabulações ou pontos e vírgulas. Em arquivos CSV, coloque perguntas com vírgula entre aspas duplas. Confira colunas deslocadas no [editor CSV](/pt/tools/csv-editor/).
- Mantenha cada pergunta e alternativa em uma linha. O Moodle interpreta linhas iniciadas por `A)` ou `B.` como alternativas e `ANSWER:` como resposta. Reformule perguntas que começam assim.
- A numeração dos registros conta o cabeçalho como 1 e ignora linhas vazias. Corrija o registro indicado para ativar a exportação. Use GIFT ou Moodle XML para várias respostas corretas ou feedback.

Para anotações de estudo em duas colunas, use o [criador de flashcards](/pt/tools/flashcard-maker/) e pratique no navegador.
