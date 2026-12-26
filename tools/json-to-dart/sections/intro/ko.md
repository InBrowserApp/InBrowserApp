## Flutter용 Dart 모델 생성

API 응답을 붙여 넣거나 UTF-8 JSON 파일을 여세요. 최상위 타입 이름을 설정한 후 코드를 프로젝트에 복사하거나 `.dart` 파일을 다운로드하세요. 생성은 로컬에서 실행되며 코드에 원래 JSON 키가 유지됩니다. 공유하기 전에 키를 확인하세요.

`{"user_id":42,"active":true}`의 클래스에는 final 필드 `int userId`와 `bool active`가 있습니다. `fromJson` 팩토리는 `user_id`를 읽고 `toJson`은 같은 키를 씁니다. 중첩 객체마다 별도의 클래스가 생성됩니다.

## 응답 디코딩 및 인코딩

생성된 Dart 3 코드는 `dart:convert`를 사용하므로 패키지 설치나 빌드 단계가 필요하지 않습니다. 기본 이름을 사용하고 JSON 문자열을 `text`에 넣은 뒤 앱에서 다음 도우미 함수를 호출하세요.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

`[{"id":1,"name":"Ada"},{"id":2}]`에서 `Response`는 `List<ResponseItem>`의 별칭입니다. 두 번째 항목에는 name이 없으므로 `name`은 `String?`이 됩니다. 누락된 필드는 다시 쓸 때 `null`이 될 수 있습니다.

## 추론된 타입 확인

샘플만으로 가능한 모든 API 응답을 알 수는 없습니다. 날짜를 포함한 문자열은 문자열로 유지됩니다. 빈 리스트나 호환되지 않는 값은 `Object?`가 될 수 있습니다. JSON 디코딩 시 특히 웹에서 정밀도가 손실될 수 있으므로 큰 식별자와 소수 금액을 확인하세요. 식별자를 문자열로 보내는 방법도 고려하세요.

[JSON 포맷터](../json-formatter/)로 다른 예제를 확인하거나 [JSON Schema 생성기](../json-schema-generator/)로 예상 구조를 설명하세요.
