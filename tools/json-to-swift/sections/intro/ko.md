## JSON에서 Swift 구조체 생성

JSON 객체나 배열을 붙여넣거나 UTF-8 파일을 여세요. 루트 타입 이름을 설정하고 코드를 Xcode에 복사하거나 `.swift` 파일을 다운로드하세요. 생성기는 브라우저에서 실행됩니다. 코드에 JSON 키가 포함되므로 공유하기 전에 확인하세요.

`{"user_id":42,"active":true}`에서 생성된 구조체에는 `let userId: Int64`와 `let active: Bool`이 있습니다. `CodingKeys` 열거형은 `userId`를 `"user_id"`에 매핑합니다. 이 매핑을 원래 키에 적용하려면 기본 키 디코딩 전략을 사용하세요.

## API 응답 디코딩

기본 이름을 사용하고 JSON이 담긴 Foundation `Data` 값의 이름이 `data`일 때, 오류를 던지는 함수에서 디코딩합니다.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

`[{"id":1,"name":"Ada"},{"id":2}]`에서 `Response`는 배열의 타입 별칭입니다. 두 번째 레코드에는 이름이 없으므로 항목 구조체는 `let name: String?`을 사용합니다. 누락된 키와 명시적인 `null`은 모두 `nil`로 디코딩됩니다. 모델을 다시 인코딩하면 해당 키가 생략될 수 있습니다.

## 추론된 타입 확인

예제만으로는 필드가 항상 존재한다고 증명할 수 없습니다. 날짜는 문자열로 유지됩니다. 부호 있는 64비트 정수에는 `Int64`를 사용합니다. 소수를 `Double`로 디코딩할 때 반올림될 수 있습니다. 금액과 큰 식별자는 API 계약과 대조하세요. 빈 배열, 혼합된 값, null만 있는 필드에는 제공된 `JSONValue` 타입이 사용될 수 있습니다. 매우 큰 숫자는 디코더의 한도를 초과할 수 있습니다.

[JSON Schema 생성기](../json-schema-generator/)로 응답을 별도로 설명하거나 Android 클라이언트용 [Kotlin 데이터 클래스 생성](../json-to-kotlin/)을 이용하세요.
