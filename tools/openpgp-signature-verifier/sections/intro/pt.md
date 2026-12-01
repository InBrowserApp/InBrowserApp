## Como verificar a assinatura PGP ou GPG de um ficheiro

Escolha o ficheiro transferido e depois a sua **Assinatura destacada**. Os nomes dos ficheiros de assinatura terminam frequentemente em `.asc`, `.sig` ou `.gpg`. Em **Chave pública**, selecione o ficheiro da chave pública do editor ou cole o respetivo texto em formato ASCII blindado. Escolha **Verificar assinatura**. O navegador processa localmente as três entradas.

## Encontrar a assinatura correspondente ao ficheiro

Uma assinatura destacada é um ficheiro OpenPGP separado, como `release.tar.gz.asc` junto de `release.tar.gz`. Selecione a mesma versão e plataforma para ambos os ficheiros. O comando GnuPG correspondente é `gpg --verify release.tar.gz.asc release.tar.gz`. As assinaturas em modo de texto normalizam os fins de linha durante a verificação. Use a transferência original tal como fornecida.

## Verificar o signatário e a impressão digital da chave pública

Uma assinatura válida corresponde ao ficheiro e a uma chave pública fornecida. Compare a impressão digital da chave pública com uma publicada numa fonte de confiança. Se não houver chave pública correspondente, obtenha a chave usada para assinar essa versão. Se a verificação falhar com a chave esperada, confirme que a transferência e a assinatura destacada correspondem.
