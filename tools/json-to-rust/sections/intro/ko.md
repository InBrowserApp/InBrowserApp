## JSON에서 Rust 구조체 생성

API 응답을 붙여 넣거나 UTF-8 JSON 파일을 여세요. 루트 타입 이름을 선택하고 Rust 코드를 복사하거나 `.rs` 파일을 다운로드합니다. 생성기는 로컬에서 실행됩니다. 샘플 값은 코드에 들어가지 않지만 원래 키는 포함됩니다.

`{"userId":42,"active":true}`의 구조체에는 `user_id: i64`와 `active: bool` 필드가 있습니다. `#[serde(rename = "userId")]` 특성이 JSON 키를 유지합니다. 중첩 객체에는 각각 구조체가 생성됩니다.

## Serde로 응답 역직렬화

Cargo 프로젝트에서 `cargo add serde --features derive`와 `cargo add serde_json`을 실행하세요. 기본 루트 이름을 사용하면 `serde_json::from_str::<Response>(text)`로 JSON 문자열을 파싱합니다. 반환된 `Result`은 애플리케이션에서 처리하세요.

최상위 배열에서 `Response`는 `Vec`의 타입 별칭입니다. `[{"id":1,"name":"Ada"},{"id":2}]`에서 두 번째 항목은 이름이 없습니다. 필드는 `Option<String>`가 됩니다. 누락 값과 null은 모두 `None`으로 역직렬화되며 기본적으로 `null`로 직렬화됩니다.

## 추론된 타입 확인

정수는 가능하면 `i64` 또는 `u64`을 사용합니다. 부동소수점 값은 `f64`을 사용하며 소수가 반올림될 수 있습니다. 혼합 타입, 빈 배열과 null로만 나타난 필드에는 `serde_json::Value`이 필요할 수 있습니다. 매우 큰 수는 정밀도를 잃거나 파서 범위를 벗어날 수 있습니다. 생성된 타입에 의존하기 전에 추가 샘플을 확인하세요. JSON 파싱에 실패하면 [JSON 포맷터](../json-formatter/)로 확인하세요.
