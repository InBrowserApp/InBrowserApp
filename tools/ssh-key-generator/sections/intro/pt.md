## O que é um par de chaves SSH?

Um par de chaves SSH é formado por uma chave pública e uma chave privada usadas para autenticar em servidores, hosts Git, sistemas de implantação e outros serviços baseados em SSH. A chave pública pode ser compartilhada. A chave privada deve permanecer secreta.

Este gerador cria chaves Ed25519, RSA, ECDSA e ML-DSA-44 + Ed25519 no formato OpenSSH inteiramente no seu navegador. Ele também mostra a impressão digital SHA-256, que é o valor compacto que o OpenSSH costuma exibir quando você verifica uma chave.

## Quando usar esta ferramenta

- Crie uma chave de desenvolvimento para um servidor de teste, remoto Git, contêiner ou ambiente temporário de laboratório.
- Gere uma chave Ed25519 quando precisar de um padrão moderno e compacto para novo acesso SSH.
- Gere uma chave RSA quando um serviço mais antigo não oferecer suporte a Ed25519.
- Copie uma chave pública para `authorized_keys` mantendo a chave privada no seu dispositivo.

## Como escolher um algoritmo

Ed25519 é o melhor padrão para a maioria das novas chaves SSH porque é pequeno, rápido e amplamente compatível com versões atuais do OpenSSH. RSA é útil para compatibilidade com equipamentos mais antigos, servidores Git legados ou requisitos de política que ainda esperam chaves RSA.

Para RSA, 4096 bits é um padrão conservador. Chaves menores de 2048 bits são mais rápidas e ainda são comuns, mas muitas equipes agora preferem 3072 ou 4096 bits para novas chaves de longa duração.

O ECDSA oferece as curvas P-256, P-384 e P-521. Escolha uma curva compatível com o sistema de destino.

ML-DSA-44 + Ed25519 é um algoritmo híbrido de assinatura pós-quântica para autenticação SSH. A chave `ssh-mldsa44-ed25519` gerada usa o formato ativado por padrão no [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Verifique se o cliente e o servidor são compatíveis com esse formato. A troca de chaves pós-quântica, como `mlkem768x25519-sha256`, é negociada pelo cliente e pelo servidor independentemente da chave de autenticação.

Para gerar uma chave FIDO2, conecte sua chave de segurança e execute `ssh-keygen -t ed25519-sk` localmente. Se o autenticador exigir ECDSA, use `ssh-keygen -t ecdsa-sk`. Você precisará do autenticador para fazer login.

## O que levar em conta

- A criptografia da chave privada é ativada por padrão. Use uma frase de senha longa e exclusiva para a sua chave pessoal. Você pode desativar a criptografia para automação ou uso temporário.
- Armazene a chave privada com permissões restritivas, como `chmod 600 <key-file>`.
- Não cole chaves privadas em tickets, chats, logs ou páginas da web desconhecidas.
- Faça a rotação das chaves quando um laptop, segredo de CI ou backup contendo a chave privada puder ter sido exposto.
