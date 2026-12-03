## Verificar uma pasta DCP antes da entrega ou da importação

Selecione **Escolher pasta DCP** e abra a pasta que contém o `ASSETMAP` ou o `ASSETMAP.xml`. A ferramenta usa o AssetMap para associar os identificadores dos elementos aos respetivos caminhos. Lê as listas de empacotamento (PKL) e as listas de composição (CPL) e assinala ficheiros em falta ou com tamanhos diferentes dos indicados. A leitura dos ficheiros XML e dos tamanhos é feita no seu dispositivo.

Abra uma composição na lista para ver o título do programa, a duração, o número de bobinas e os idiomas de áudio declarados na CPL. A ferramenta calcula a duração a partir da cadência indicada e da duração de reprodução de cada bobina. Se a lista de composição omitir os idiomas de áudio, a ferramenta indica que esse dado não foi declarado.

## Como consultar apenas um ficheiro CPL em XML

Selecione **Abrir CPL em XML** se tiver recebido apenas a lista de composição ou se só precisar de consultar os dados do programa. Abra a pasta DCP completa para verificar as referências aos ficheiros e comparar os tamanhos. A ferramenta aceita manifestos nos formatos SMPTE e Interop.

## Porque é que um DCP complementar pode indicar ficheiros em falta?

Uma versão complementar (VF, Version File) pode referenciar elementos de imagem, áudio ou legendas guardados na versão original correspondente (OV, Original Version). Se recebeu uma VF, confirme de que OV precisa e verifique se ambas estão disponíveis para importação no servidor de projeção. Se o DCP tiver sido entregue como um pacote autónomo, indique ao remetente o caminho ou o identificador do elemento em falta para que possa reenviar o ficheiro.

A verificação da pasta abrange as referências dos manifestos, a presença dos ficheiros e os tamanhos disponíveis. A validação de hashes, a verificação de KDM e a compatibilidade de reprodução exigem um verificador DCP completo ou um teste de importação.
