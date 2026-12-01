## Verifique uma cadeia de certificados PEM

Abra um arquivo com certificados PEM, como `fullchain.pem`, ou cole os blocos de certificados. Coloque primeiro o certificado final e, em seguida, os certificados das CAs intermediárias na ordem dos emissores. Se tiver o certificado raiz, você pode incluí-lo como o último bloco. Selecione **Verificar cadeia** para ver o emissor, as datas de validade em UTC e o resultado da verificação da assinatura de cada certificado.

## Encontre um emissor ausente ou incorreto

Cada certificado é verificado com o próximo do conjunto. Se o nome do emissor for diferente, confira a ordem e verifique se falta um intermediário. Se os nomes corresponderem e a verificação da assinatura falhar, pode ser um emissor com o mesmo nome e uma chave diferente. O analisador também verifica as restrições básicas de CA do emissor, o uso da chave para assinar certificados quando indicado e o limite de comprimento do caminho de certificação.

Os servidores TLS costumam enviar o certificado final e os intermediários. Se o emissor do último certificado estiver fora do conjunto, confira se é um intermediário que o servidor precisa enviar ou uma raiz em que seus clientes já confiam. Uma autoassinatura válida pode ser verificada com a chave pública do próprio certificado. A confiança nesse certificado vem das âncoras de confiança configuradas no cliente.

## Interprete a validade e a confiança

O período de validade é comparado com a hora atual do seu dispositivo. Essas verificações ajudam a identificar problemas no conjunto PEM. O repositório de confiança do cliente, o nome do host, a finalidade do certificado, as informações de revogação e outras políticas do caminho de certificação influenciam a aceitação da cadeia por um aplicativo. Os certificados permanecem no navegador. Consulte a [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) sobre perfis de certificados e [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) para verificar uma cadeia com um repositório de confiança explícito.
