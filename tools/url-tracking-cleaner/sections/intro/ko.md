## 링크에서 추적 매개변수를 제거하는 방법

**정리할 링크**에 HTTP 또는 HTTPS 주소를 붙여넣으세요. 여러 URL을 정리하려면 한 줄에 하나씩 입력하세요. 입력할 때마다 결과가 갱신되고 제거된 매개변수의 개수와 이름이 표시됩니다. **결과 복사**를 선택하면 목록을 복사합니다. 링크를 열지 않고 브라우저에서 텍스트를 편집합니다.

## 어떤 추적 매개변수가 제거되나요?

`utm_source`, `utm_campaign` 같은 일반적인 캠페인 태그, `fbclid`, `gclid` 같은 광고 클릭 ID와 YouTube, Instagram, Spotify, Bilibili 등의 일부 공유 식별자를 제거합니다. 예를 들어 `https://example.com/search?q=coffee&utm_source=newsletter#results`는 `https://example.com/search?q=coffee#results`가 됩니다. 검색어와 프래그먼트는 같은 결과를 가리킵니다.

## 정리된 URL에는 무엇이 남나요?

경로, 프래그먼트와 유지되는 쿼리 매개변수의 표기, 인코딩, 순서는 그대로 보존됩니다. YouTube 타임스탬프와 알 수 없는 사이트 매개변수도 여기에 포함됩니다. `X-Amz-Signature`나 `sig` 같은 일반적인 서명 필드가 있는 URL은 쿼리를 변경하면 접근이 중단될 수 있어 그대로 유지됩니다. 지원하지 않는 주소와 비어 있지 않은 다른 줄도 입력한 그대로 남습니다.
