## Copie os cabeçalhos originais do e-mail

Abra o código-fonte da mensagem e copie todos os cabeçalhos ou abra um arquivo EML salvo. No Gmail, escolha **Mostrar original** no menu Mais da mensagem. No Outlook, os cabeçalhos de Internet aparecem nos detalhes da mensagem. O analisador usa a seção de cabeçalhos e a processa localmente no navegador. Consulte as instruções do [Gmail](https://support.google.com/mail/answer/29436?hl=en) e do [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Leia a rota de entrega SMTP

Quando aceitam uma mensagem, os servidores de e-mail adicionam um cabeçalho `Received` no início da seção. A linha do tempo inverte a ordem desses campos para exibir primeiro a etapa mais antiga. Cada etapa mostra o servidor de envio, o de recebimento, o protocolo quando informado e o horário registrado em UTC. Abra **Cabeçalho Received** para comparar os dados extraídos com o campo original. Consulte a [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) e a [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Interprete os atrasos entre etapas

O atraso é a diferença entre dois horários registrados consecutivos. No exemplo, o servidor de envio e o servidor de recebimento registram a mensagem com 42 segundos de diferença. Se faltar um horário, o intervalo fica indeterminado. Se o horário registrado for anterior ao da etapa precedente, verifique se há diferenças entre os relógios dos servidores. Os cabeçalhos descrevem a rota registrada nesta cópia da mensagem. Consulte os logs do seu provedor de e-mail para confirmar onde ocorreu um atraso ou se a mensagem chegou à caixa de entrada.
