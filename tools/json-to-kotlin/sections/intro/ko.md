## JSON에서 Kotlin 데이터 클래스 생성하기

JSON 객체나 배열을 붙여 넣거나 UTF-8 파일을 여세요. 최상위 타입 이름을 선택한 다음 Kotlin 코드를 복사하거나 `.kt` 파일을 다운로드합니다. 생성기는 브라우저에서 실행됩니다. 코드에 속성 이름이 포함되므로 공유하기 전에 확인하세요.

`{"user_id":42,"active":true}`에서는 `val userId: Long`과 `val active: Boolean`을 가진 `@Serializable` 데이터 클래스가 생성됩니다. `@SerialName("user_id")` 어노테이션은 JSON 키를 그대로 유지합니다. 중첩 객체에는 별도의 클래스가 생성됩니다.

## API 응답 디코딩하기

Kotlin 직렬화 컴파일러 플러그인을 활성화하고 `kotlinx-serialization-json` 라이브러리를 추가하세요. 기본 타입 이름을 사용하고 JSON 문자열을 `text`에 담았다면 애플리케이션에서 다음 표현식을 사용합니다.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

최상위 배열의 경우 `Response`는 리스트의 타입 별칭입니다. `[{"id":1,"name":"Ada"},{"id":2}]`에서 두 번째 레코드에는 name 키가 없으므로 항목 클래스는 `val name: String? = null`을 사용합니다. 모든 레코드에 키가 있지만 일부 값이 null이면 속성은 null을 허용하되 기본값은 없습니다.

## 추론된 타입 확인하기

샘플만으로 필수 필드를 확정할 수 없습니다. 날짜를 포함한 문자열은 문자열로 유지됩니다. 부호 있는 64비트 범위의 정수에는 `Long`을 사용합니다. 소수에는 반올림이 발생할 수 있는 `Double`이 사용될 수 있으므로 금액에 사용하기 전에 정밀도를 확인하세요. 빈 배열, 혼합 타입, 지원 범위를 벗어난 숫자에는 `JsonElement`가 필요할 수 있습니다.

데이터를 별도로 설명하려면 [JSON Schema 생성기](../json-schema-generator/)를, Jackson용으로는 [Java 클래스 생성기](../json-to-java/)를 사용하세요.
