## CSV를 XML로 변환하는 방법

스프레드시트 범위를 붙여 넣거나 UTF-8 CSV 또는 TSV 파일을 여세요. 감지된 구분자를 미리보기에서 확인합니다. 첫 행에 열 이름이 있으면 머리글 옵션을 켜 두세요. 그렇지 않으면 첫 행은 데이터가 되고 열 이름은 `column1`, `column2` 등이 됩니다.

루트 요소가 문서를 감싸고 각 데이터 행은 자식 요소가 됩니다. 상품 목록이라면 `rows`를 `catalog`로, `row`를 `product`로 바꾸세요. 머리글 `sku,title`과 레코드 `001,"Tea & coffee, 2 kg"`는 다음 XML을 만듭니다.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## 특이한 열 이름은 어떻게 되나요?

`sku`처럼 고유한 머리글은 요소 이름이 됩니다. 머리글 하나라도 비어 있거나 중복되거나 지원하는 이름 규칙에 맞지 않으면 모든 값에 `<field name="Unit price">12.50</field>` 같은 field 요소를 사용합니다. 원래 표기와 열 순서를 유지합니다. 가져오는 프로그램에 특정 태그가 필요하면 [CSV 편집기](/ko/tools/csv-editor/)에서 머리글을 바꾸세요.

## 가져오기 준비

값은 텍스트로 유지되고 빈 셀은 빈 요소가 됩니다. 구분자나 줄바꿈이 포함된 필드는 따옴표로 감싸고 내부 따옴표는 두 번 쓰세요. 빈 줄은 건너뛰며 모든 레코드의 필드 수는 같아야 합니다.

변환은 로컬에서 실행됩니다. 입력은 256 KiB, 100열, 50,000셀, XML 출력은 2 MiB로 제한됩니다. 필요한 스키마에 맞는지 [XML 스키마 검사기](/ko/tools/xml-schema-validator/)로 확인하세요. 기존 문서에서 행을 추출하려면 [XML을 CSV로 변환](/ko/tools/xml-to-csv-converter/)을 사용하세요.
