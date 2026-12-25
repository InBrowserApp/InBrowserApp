## SVG를 CSS 배경으로 사용하기

`<svg>` 요소를 붙여 넣고 `background-image`를 선택한 다음 선언을 CSS 규칙에 복사하세요. 루트에 SVG 네임스페이스가 없으면 변환기가 추가합니다. 미리보기에는 페이지의 크기나 마스크를 적용하기 전 원본 이미지가 표시됩니다.

버튼에 샘플 아이콘을 적용해 보세요. `background-repeat: no-repeat;`, `background-position: center;`, `background-size: 24px 24px;`을 설정하면 아이콘 하나가 가운데 표시됩니다. SVG의 `viewBox`를 유지해야 의도한 대로 크기가 조절됩니다.

## 데이터 URL에 %23이 들어가는 이유는 무엇인가요?

데이터 URL은 이미지를 스타일시트에 포함합니다. `data:image/svg+xml,` 뒤의 부분은 퍼센트 인코딩된 UTF-8입니다. 문자 `#`은 URL 프래그먼트의 시작을 나타내므로 `#2563eb` 같은 색상은 `%232563eb`가 됩니다. 따옴표와 줄 바꿈도 인코딩됩니다. CSS 속성이나 `url()`로 감싸지 않은 URL만 필요하면 데이터 URL을 선택하세요.

## 마스크로 아이콘 색상 변경하기

배경으로 불러온 SVG는 별도의 이미지이므로 주변 텍스트 색상을 상속하지 않습니다. 단색 아이콘은 너비와 높이가 있는 요소에 `mask-image`를 복사하고 `background-color: currentColor;`, `mask-size: contain;`, `mask-repeat: no-repeat;`을 추가하세요. 불투명한 영역은 요소의 색상을 보여 주고 투명한 영역은 숨깁니다.

작고 독립적인 아이콘이 가장 적합합니다. 이미지 모드에서는 외부 글꼴이나 링크된 이미지를 사용하지 못할 수 있습니다. 인코딩은 스크립트를 제거하지 않으며 신뢰할 수 없는 SVG를 HTML에 안전하게 삽입할 수 있게 해 주지도 않습니다. [SVG 최적화 도구](/ko/tools/svg-optimizer/)로 원본 크기를 줄이거나 [파일 데이터 URI 변환기](/ko/tools/file-to-data-uri-converter/)로 Base64 파일 URL을 만드세요.
