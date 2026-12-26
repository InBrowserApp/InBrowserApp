## API 응답에서 Java 클래스 생성

JSON 객체나 배열을 붙여 넣거나 UTF-8 파일을 여세요. public 클래스 이름을 설정하고 코드를 복사하거나 해당 `.java` 파일을 다운로드합니다. 처리는 브라우저에서 이루어집니다. 코드에 속성 이름과 추론된 타입이 포함되므로 공유 전에 확인하세요.

예를 들어 `{"user_id":42,"active":true}`는 public 필드 `Long userId`와 `Boolean active`를 생성합니다. Jackson의 `@JsonProperty("user_id")`는 원래 키를 Java 필드에 매핑합니다. 중첩 객체는 같은 파일의 정적 클래스가 됩니다.

## Jackson으로 JSON 읽기

프로젝트에 Jackson Databind 2.x를 추가하세요. 기본 클래스 이름과 `json`이라는 문자열을 사용한다면 `IOException`을 처리하는 메서드 안에서 다음을 사용하세요.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

최상위 배열은 `ArrayList` 하위 클래스를 생성합니다. `[{"id":1,"name":"Ada"},{"id":2}]`에서는 두 레코드가 항목 클래스에 반영됩니다. 두 번째 항목의 `name`은 null입니다. 누락 필드와 명시적 null은 Java에서 같은 값을 가질 수 있습니다.

## 추론된 타입 확인

날짜와 앞에 0이 있는 ID를 포함해 문자열은 문자열로 유지됩니다. 정수는 `Long` 또는 `BigInteger`, 소수는 `BigDecimal`을 사용합니다. 빈 배열, null만 있는 필드와 혼합 타입에는 `JsonNode`가 필요할 수 있습니다. API 문서와 비교해 확인하세요. 빈 속성 이름은 지원되지 않습니다.

샘플만으로 필수 필드를 증명할 수 없습니다. 구조를 별도로 설명하려면 [JSON Schema 생성기](../json-schema-generator/), 웹 클라이언트에는 [TypeScript 타입 생성](../json-to-typescript-zod/)을 사용하세요.
