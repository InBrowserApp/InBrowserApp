## Como extrair números de telefone de texto

Cole contatos, notas de reunião ou assinaturas de e-mail em **Texto de origem**. Por padrão, o extrator procura números internacionais iniciados por `+`. Para incluir números nacionais, escolha o país ou região a que pertencem. Números internacionais com código continuam funcionando ao selecionar uma região.

Por exemplo, escolha Reino Unido para reconhecer `020 7946 0958`. Ele se torna `+442079460958`, o mesmo resultado de `+44 20 7946 0958`. Se a lista contiver números nacionais de vários países, processe cada grupo separadamente ou adicione primeiro os códigos internacionais corretos.

## Quais números são mantidos?

Os resultados seguem a ordem original. Espaços, parênteses e hífens são removidos. Com **Remover duplicados** ativado, apenas a primeira ocorrência de cada número normalizado é listada. Ramais reconhecidos permanecem separados. Por exemplo, `+1 202-555-0148 ext. 23` torna-se `+12025550148 ext. 23`.

Use um número por linha ou separe entradas com vírgulas, ponto e vírgula ou tabulações. Marque ramais explicitamente com `ext.` ou `x`. Códigos curtos e formatos incomuns podem não ser encontrados. Alguns identificadores podem parecer números de telefone. Uma correspondência não confirma que a linha está ativa nem identifica seu dono.

## Copiar ou salvar a lista

Confira os resultados antes de copiar ou baixar a lista como texto UTF-8. Ao colar em uma planilha, formate primeiro a coluna de destino como texto para manter o `+` inicial. O processamento permanece no navegador. Cole até 50.000 caracteres por vez.

Para endereços de e-mail no mesmo texto, use o [extrator de e-mails](../email-extractor/). Para ocultar dados pessoais antes de compartilhar um documento, use o [ocultador de texto sensível](../text-redactor/).
