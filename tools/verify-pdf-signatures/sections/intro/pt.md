## Como verificar assinaturas digitais de um PDF

Escolha um PDF que você recebeu, como um contrato, uma nota fiscal ou um relatório. A verificação começa automaticamente e mostra um resultado para cada assinatura digital ou carimbo de data e hora do documento. O PDF fica no navegador. Use **Testar um PDF assinado** para ver como aparece nos resultados uma assinatura com certificado.

## Como interpretar o resultado de integridade

**Integridade do conteúdo assinado confirmada** significa que a assinatura criptográfica corresponde ao PDF atual. O resultado **Alterações após a assinatura** indica que a assinatura corresponde a uma versão assinada anterior e que o arquivo contém dados adicionados depois. Outra assinatura, a atualização de um formulário ou a inclusão de dados de validação pode criar uma versão posterior. Em documentos assinados mais de uma vez, confira o resultado de cada assinatura.

**A assinatura não corresponde** significa que os bytes assinados ou os dados da assinatura não passaram na verificação de integridade. Resultados diferentes indicam uma assinatura incompatível ou a falta dos dados necessários para verificá-la. Se aparecer **Nenhuma assinatura digital encontrada**, o PDF ainda pode conter a imagem visível de uma assinatura ou um campo de assinatura vazio.

## Como consultar o certificado e sua impressão digital

Abra **Detalhes da assinatura** para ver o titular, o emissor, as datas de validade e a impressão digital SHA-256 do certificado, quando disponíveis. Esses dados vêm do certificado incluído no arquivo assinado. Você pode comparar a impressão digital com a de um certificado obtido de uma fonte confiável. Para confirmar a identidade do titular e o status de revogação, siga o procedimento de verificação de certificados da sua organização. O horário da assinatura no PDF pode vir do relógio de quem assinou.

## Quais formatos de assinatura PDF podem ser verificados?

A ferramenta verifica assinaturas destacadas CMS ou PKCS#7, assinaturas PAdES que usam `ETSI.CAdES.detached` e carimbos de data e hora do documento conforme a RFC 3161. Um carimbo vincula uma versão do PDF ao horário registrado por um serviço de carimbo de tempo. A confiança no certificado e o status de revogação exigem uma verificação separada.
