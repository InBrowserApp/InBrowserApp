## Encontre coordenadas por azimute e distância

Para projetar um ponto a partir de uma pista de geocaching ou nota de campo, insira primeiro a latitude inicial e depois a longitude. Use graus decimais, por exemplo `51.5074, -0.1278`. Se usar vírgulas decimais, separe os números com ponto e vírgula. Converta primeiro [graus, minutos e segundos](../dms-coordinate-converter/) se necessário.

Insira a direção no sentido horário a partir do norte verdadeiro. Um azimute de 0° ou 360° aponta ao norte, 90° a leste, 180° ao sul e 270° a oeste. Uma bússola magnética precisa de correção pela declinação magnética local. Escolha uma unidade de distância e copie o destino ou use-o como início da próxima etapa. As coordenadas permanecem no navegador.

## Como o ponto final é calculado

O cálculo segue uma geodésica no elipsoide WGS 84. Partindo de `0, 0` e seguindo para leste por 111319,49 m ao longo do equador, chega-se perto de `0, 1`. Ao cruzar o meridiano de 180°, a longitude muda entre leste e oeste.

O azimute final é a direção de deslocamento na chegada. Pode diferir do inicial porque os meridianos convergem. O cálculo ignora estradas, altitude e terreno. Para encontrar a menor distância na superfície e o azimute inicial entre dois pontos conhecidos, use [distância entre coordenadas GPS](../latitude-longitude-distance-calculator/).
