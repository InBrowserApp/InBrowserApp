## Converter um desenho DWG para SVG

Clique em **Abrir arquivo DWG** ou solte um desenho `.dwg`. Clique em **Experimentar um exemplo** para abrir um suporte com perfil, furos, linhas de centro e anotações. Confira a prévia do desenho e clique em **Baixar SVG** para salvar um arquivo vetorial que pode ser usado em uma página web, um documento ou um editor de vetores. O desenho de origem é processado no seu dispositivo.

## Escolher as camadas que deseja manter

Use **Camadas** para incluir apenas as partes de que você precisa. Por exemplo, mantenha o perfil e os furos para uma ilustração ou acrescente as linhas de centro e as anotações para criar um desenho anotado. No SVG, cada camada selecionada fica em um grupo vetorial separado, com seu próprio nome.

## Preservar a escala do desenho

Quando o DWG especifica uma unidade de comprimento, como milímetros ou polegadas, o SVG expressa as dimensões físicas em milímetros. Para desenhos sem unidade, o atributo `viewBox` do SVG usa as coordenadas do desenho. A prévia ajusta o desenho ao espaço disponível na tela, e o SVG inclui uma pequena margem em torno da geometria selecionada.

## Que partes de um DWG esta ferramenta pode exportar?

O conversor lê a geometria 2D comum do espaço do modelo, incluindo linhas, polilinhas, arcos, círculos, blocos e textos compatíveis. Os textos compatíveis são convertidos em contornos vetoriais com as fontes disponíveis, por isso podem ter uma aparência diferente da original. Para uma folha no espaço do papel, exporte ou mova primeiro a geometria necessária para o espaço do modelo no seu programa CAD. Incorpore ao DWG os desenhos vinculados como referências externas antes de converter. Se o DWG for composto de sólidos 3D, exporte um desenho 2D primeiro.
