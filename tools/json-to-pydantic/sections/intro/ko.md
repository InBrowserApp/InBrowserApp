## JSON 응답에서 Pydantic 모델 생성

JSON 객체나 배열을 붙여 넣거나 로컬 파일을 여세요. 루트 모델의 이름을 지정한 뒤 코드를 복사하거나 `models.py`를 다운로드합니다. 생성기는 브라우저에서 실행되며 Python 3.10+와 Pydantic v2용 가져오기를 포함합니다.

예를 들어 모델 이름을 `User`로 정하고 `{"userId":42,"active":true}`를 입력하세요. 생성된 클래스는 `user_id`라는 Python 속성을 사용하면서 별칭으로 원래 키를 받습니다.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Pydantic v2를 설치한 뒤 JSON 문자열에 `User.model_validate_json(text)`를 호출하세요. 생성된 인스턴스에서 `user.model_dump(by_alias=True, exclude_unset=True)`를 사용하면 원래 키를 유지하고 없었던 필드는 생략합니다.

## 배열, 누락 필드와 null은 어떻게 처리하나요?

최상위 배열은 `RootModel`을 사용합니다. 생성기는 모든 항목을 살펴보고 객체 간 필드를 합칩니다. 중첩 모델은 이를 사용하는 클래스보다 먼저 나타납니다.

모든 객체에 `name`이 있지만 일부 값이 null이면 `name: str | None` 같은 필드는 여전히 필수입니다. 일부 객체가 이를 생략하면 `name: str | None = None`으로 생략을 허용합니다. FastAPI로 API 요청을 검증할 때 중요한 규칙입니다.

## 코드를 사용하기 전에 무엇을 검토해야 하나요?

빈 배열, null만 있는 필드와 호환되지 않는 타입은 `Any`를 만들 수 있습니다. 날짜와 URL은 문자열로 유지됩니다. 샘플만으로 API가 보장하는 키, 허용 값이나 적용할 제약 조건을 알 수 없습니다. API 계약과 비교해 타입과 기본값을 검토하세요. 언어에 독립적인 설명은 [JSON Schema 생성기](../json-schema-generator/)를 사용하세요.
