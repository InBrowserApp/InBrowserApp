## Como encontrar contatos duplicados em um arquivo VCF

Exporte sua lista de contatos no formato vCard pelo aplicativo de contatos. Selecione acima o arquivo `.vcf` em UTF-8 para verificá-lo no seu dispositivo. Para comparar duas exportações, primeiro junte os arquivos com a [ferramenta para unir arquivos VCF](../vcf-merger/). Se quiser revisar todas as cópias, desative nessa ferramenta a remoção de cartões idênticos.

Cada grupo mostra um número de telefone ou endereço de e-mail presente em pelo menos dois cartões diferentes. Compare os nomes, as organizações e os dados de contato. Por exemplo, duas versões de um contato podem ter o mesmo e-mail, mas só uma delas incluir o celular. Antes de excluir o cartão mais antigo, confira se ele não contém informações de que você ainda precisa.

## Quais dados entram na comparação?

- A comparação dos endereços de e-mail ignora diferenças entre maiúsculas e minúsculas. Os pontos e os sufixos acrescentados com o sinal de mais são mantidos.
- Os telefones precisam ter pelo menos sete dígitos. Espaços, parênteses, pontos e hífens são ignorados. Por exemplo, `+1 (202) 555-0142` corresponde a `+12025550142`. O sinal de mais no início faz diferença. A ferramenta nunca deduz o código do país e ignora números com ramais ou instruções adicionais de discagem.
- A ferramenta também verifica e-mails e telefones secundários. O nome por si só não basta para agrupar contatos.

Uma família pode compartilhar um telefone fixo e vários colegas podem usar a mesma caixa de entrada. Nesses casos, mantenha os dois cartões. Um cartão pode aparecer em vários grupos. O número dele indica a posição no arquivo original e a exclusão vale para todos os grupos.

## O que acontece com os contatos originais?

De início, todos os contatos estão incluídos. O arquivo baixado contém os cartões que você manteve na ordem original, inclusive os que não têm dados em comum. As fotos e os campos personalizados permanecem nos respectivos cartões. Os dados dos cartões excluídos não são mesclados com os de outros contatos. Guarde uma cópia de segurança e confira o novo arquivo antes de importá-lo. Se a lista ainda contiver os contatos originais, a importação poderá criar novas duplicatas.

Para visualizar os campos principais em uma planilha, use o [conversor de vCard e CSV](../vcard-csv-converter/).
