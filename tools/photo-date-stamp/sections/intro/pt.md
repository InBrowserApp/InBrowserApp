## Como adicionar data às fotos

Escolha uma ou mais fotos estáticas JPEG, PNG ou WebP. A prévia usa a data original de captura de cada foto quando disponível. Escolha um canto, tamanho e cor do texto e decida se inclui a hora. Alterne entre as fotos para verificar se a marca deixa rostos e detalhes importantes visíveis.

Baixe a foto selecionada ou o lote em ZIP. Por exemplo, em uma viagem de três dias, mantenha a data da câmera de cada foto e aplique o mesmo estilo a todas. Para digitalizações de um único evento, insira uma data e aplique ao lote.

## De onde vem a data?

A ferramenta lê o campo EXIF `DateTimeOriginal`. Uma leitura da câmera `2024:06:15 18:30:12` pode aparecer como **2024-06-15 18:30**. A hora permanece no relógio da câmera, mesmo que o navegador esteja em outro fuso. Se o relógio da câmera estiver errado, edite a data ou hora antes de exportar.

Aplicativos de mensagens e capturas de tela frequentemente omitem a data de captura. A data de modificação pode ser apenas o dia da cópia, por isso a ferramenta deixa datas ausentes em branco. Use o [visualizador EXIF](/pt/tools/exif-viewer/) para inspecionar os metadados originais.

## O que muda na cópia baixada?

A marca passa a fazer parte dos pixels da imagem. O original permanece inalterado. A cópia mantém as dimensões e a orientação exibidas. Fotos JPEG são recodificadas como JPEG, o que pode reduzir um pouco a qualidade. Entradas PNG e WebP geram cópias PNG com transparência preservada. Os metadados originais não são copiados. Para nome, aviso de direitos autorais ou logotipo, use a [ferramenta de marca d’água](/pt/tools/image-watermark/).
