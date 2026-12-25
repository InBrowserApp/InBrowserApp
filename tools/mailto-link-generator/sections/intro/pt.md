## Como criar um link de e-mail

Informe o endereço do destinatário, por exemplo `hello@example.com`. Adicione um assunto ou uma mensagem em texto simples se quiser preparar um rascunho para o remetente. Separe os endereços com vírgulas. Você também pode deixar o destinatário em branco para criar um modelo reutilizável.

- Cole o **link mailto** no campo de URL do editor do site, de um botão ou de uma assinatura. Por exemplo, `mailto:hello@example.com?subject=Status%20do%20pedido` preenche o destinatário e o assunto “Status do pedido”.
- Insira o **código HTML** no código-fonte da página. Escolha o texto visível do link, como “Tirar dúvidas sobre um pedido”. Esse texto não aparece no e-mail.

## Espaços, caracteres especiais e quebras de linha

Em uma URL mailto, o espaço vira `%20`, o sinal de mais vira `%2B` e a quebra de linha vira `%0D%0A`. Digite o texto original uma única vez. Por exemplo, `A & B` vira `A%20%26%20B`. A versão HTML usa `&amp;` entre os campos para que o navegador interprete a URL corretamente. Use o [codificador e decodificador de componentes de URL](/pt/tools/url-component-encoder-decoder/) para conferir um valor codificado isoladamente.

## O que acontece quando alguém abre o link?

Um aplicativo de e-mail configurado pode abrir um rascunho editável. O remetente revisa a mensagem e decide se quer enviá-la. Alguns aplicativos ignoram Cc ou Cco, cortam rascunhos longos ou exigem um aplicativo de e-mail padrão. Escreva mensagens curtas e teste o link nos dispositivos em que ele será usado. Um link mailto padrão não permite anexar arquivos.

Todos os campos ficam visíveis no link, até mesmo Cco. Evite endereços privados e dados confidenciais em links públicos. A ferramenta aceita endereços de e-mail comuns com caracteres ASCII e sem nomes de exibição. O [validador de e-mail](/pt/tools/email-validator/) verifica a estrutura do endereço, mas não pode confirmar se a caixa de e-mail existe.
