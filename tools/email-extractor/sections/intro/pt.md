## Como extrair endereços de e-mail de um texto

Cole a linha de destinatários de uma mensagem, notas de reunião ou células de uma planilha. A lista é atualizada enquanto você digita. Nomes, colchetes angulares e pontuação ao redor são omitidos. Copie os endereços ou baixe um arquivo de texto simples com um endereço por linha.

Por exemplo, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` contém três ocorrências. Com **Remover duplicatas** ativado, a lista contém dois endereços na ordem original.

- `Ana@example.org`
- `sam+team@events.example.com`

## Quais endereços são considerados duplicatas?

Nomes de domínio não diferenciam maiúsculas de minúsculas, então a primeira forma de `Ana@example.org` é mantida. A parte antes do sinal @ pode diferenciar maiúsculas de minúsculas. O extrator mantém `Ana@example.org`, `ana@example.org` e `Ana+work@example.org` separados. Ele não aplica regras específicas de provedores para pontos ou etiquetas com sinal de mais. Desative a remoção de duplicatas para manter todas as ocorrências.

## O que o extrator reconhece?

Ele procura endereços de e-mail ASCII comuns com um domínio que contém ponto, incluindo subdomínios e etiquetas com sinal de mais. Partes locais entre aspas, endereços não ASCII e formas ocultas como `name [at] example.com` não são contemplados. Revise a lista antes de usá-la, especialmente se a origem contiver código ou URLs.

O texto permanece no navegador. A ferramenta não abre links nem contata servidores de e-mail. Encontrar um endereço não prova que a caixa postal existe. Use o [validador de e-mail](/pt/tools/email-validator/) para verificar a sintaxe de um endereço.
