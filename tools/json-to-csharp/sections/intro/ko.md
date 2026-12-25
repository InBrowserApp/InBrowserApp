## JSON 응답에서 C# 클래스 생성

JSON 객체나 배열을 붙여 넣거나 UTF-8 JSON 파일을 여세요. 루트 클래스 이름을 선택하고 코드를 복사하거나 `Models.cs`를 다운로드합니다. 생성은 브라우저에서 이루어집니다. 속성 이름이 소스에 나타나므로 공유 전에 확인하세요.

예를 들어 `{"user_id":42,"isActive":true}`는 `UserId`라는 `long` 속성과 `IsActive`라는 `bool` 속성을 생성합니다. C# 이름을 바꿔야 해도 `JsonPropertyName` 특성이 원래 JSON 키를 유지합니다.

## System.Text.Json으로 데이터 읽기

생성된 파일을 .NET 8 프로젝트에 추가하세요. 기본 클래스 이름과 `json`이라는 문자열을 사용하면 다음과 같이 역직렬화합니다.

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

최상위 배열은 컬렉션 클래스를 생성합니다. `[{"id":1,"name":"Ada"},{"id":2}]`에서는 두 레코드를 확인하고 두 번째에 `Name`이 없으므로 nullable로 만듭니다. C#에서는 누락된 속성과 명시적 null 모두 null이 될 수 있습니다.

## 추론된 타입 확인

날짜와 앞에 0이 있는 식별자를 포함해 문자열은 문자열로 유지됩니다. 일반 정수는 `long`, 일반적인 소수는 `decimal`을 사용합니다. 빈 배열, null만 있는 필드, 호환되지 않는 값과 지원 정밀도를 벗어난 숫자는 `JsonElement`가 될 수 있습니다. API 문서와 비교해 확인하세요.

샘플만으로 모든 필수 필드나 미래 값을 확정할 수 없습니다. 모델에 의존하기 전에 더 많은 응답으로 테스트하세요. 데이터를 별도로 설명하려면 [JSON Schema 생성기](../json-schema-generator/), 웹 클라이언트에는 [JSON을 TypeScript로](../json-to-typescript-zod/)를 사용하세요.
