## Encriptar um ficheiro no formato age

Abra **Encriptar** e escolha um ficheiro. Selecione **Frase de acesso** para o proteger com uma frase que consiga memorizar, ou use **Chaves públicas dos destinatários** para o encriptar para alguém com uma chave age. Introduza um destinatário por linha ou escolha um ficheiro de destinatários. Cada destinatário indicado pode desencriptar o ficheiro `.age` resultante com a sua própria chave privada. Depois, escolha **Descarregar ficheiro**.

## Desencriptar um ficheiro age no navegador

Abra **Desencriptar** e escolha um ficheiro age binário ou ASCII blindado. Introduza a frase original ou escolha **Chave privada** e introduza a chave ou selecione o respetivo ficheiro de identidade. O navegador verifica o ficheiro encriptado antes de disponibilizar o resultado. Como o age guarda o conteúdo do ficheiro, o nome desencriptado é sugerido com base no nome selecionado.

## Usar os mesmos ficheiros na linha de comandos age

A ferramenta suporta chaves públicas nativas `age1` e híbridas `age1pq1` e as respetivas chaves privadas. Por exemplo, `age -p -o report.pdf.age report.pdf` cria um ficheiro encriptado com frase de acesso e `age -d -i key.txt -o report.pdf report.pdf.age` abre um ficheiro encriptado para destinatários. Ficheiros cujo fator de trabalho da frase de acesso exceda 18 requerem a linha de comandos age. O navegador processa o ficheiro e as credenciais localmente.
