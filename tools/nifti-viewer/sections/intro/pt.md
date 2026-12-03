## Abrir um volume NIfTI

Selecione **Abrir arquivo NIfTI** ou arraste um arquivo `.nii` ou `.nii.gz` para o visualizador. Ele lê volumes tridimensionais individuais NIfTI-1 e NIfTI-2 localmente no navegador. Selecione **Testar o exemplo de cérebro** para explorar um modelo cerebral MNI152 com resolução reduzida. [Fonte do exemplo MNI152](https://github.com/niivue/niivue-demo-images)

## Percorrer cortes em três direções

Use **Visualização dos cortes** para mostrar os três planos ou apenas um deles. **Axial** mostra cortes de baixo para cima, **Coronal** de trás para frente e **Sagital** da esquerda para a direita. Arraste um controle deslizante ou clique na imagem para mover a cruz de referência. Você também pode selecionar um controle deslizante e usar as teclas de seta. Se o arquivo não especificar a orientação anatômica, o visualizador mostrará eixos numéricos.

## Consultar dimensões e espaçamento entre voxels

**Dimensões** mostra o número de voxels ao longo de cada eixo na ordem do arquivo. **Espaçamento entre voxels** mostra a distância entre os centros de voxels adjacentes nesses mesmos eixos, na unidade definida no cabeçalho. O espaçamento pode variar entre os eixos. Os planos anatômicos exibidos usam a transformação espacial do arquivo, de modo que suas contagens de cortes podem seguir uma ordem de eixos diferente. [Referência do cabeçalho NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
