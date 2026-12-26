## Googlebot이 이 URL을 크롤링할 수 있나요?

사이트의 `/robots.txt` 규칙을 붙여넣고 전체 URL 또는 `/shop/item` 같은 경로를 입력한 다음 크롤러 이름을 선택하세요. 편집할 때마다 결과가 업데이트됩니다. 줄 번호를 통해 결과를 결정한 규칙을 찾을 수 있습니다. 새 파일을 만들려면 [robots.txt 생성기](../robots-txt-generator/)를 여세요.

테스터는 제공된 규칙을 경로와 쿼리 문자열에 적용하고 `#reviews` 같은 프래그먼트는 무시합니다. 사이트에 접속하거나 HTTP 응답을 확인하거나 파일이 해당 호스트에 속하는지 검증하지 않습니다. 실제 환경에서는 스킴, 호스트, 포트가 일치해야 합니다.

## 어떤 규칙이 우선하나요?

테스터는 대소문자를 구분하지 않고 사용자 에이전트 토큰이 같은 그룹을 합칩니다. 정확히 일치하는 그룹이 없을 때만 `*` 그룹을 사용합니다. 브라우저의 전체 사용자 에이전트 문자열이 아닌 `Googlebot` 또는 `Bingbot` 같은 제품 토큰을 테스트하세요. 크롤러에 따라 별칭이나 다른 대체 그룹을 사용할 수 있습니다.

경로는 대소문자를 구분합니다. 일치하는 패턴 중 가장 긴 것이 우선하며 길이가 같으면 `Allow`가 우선합니다. 예를 들어 `Disallow: /shop/`은 `/shop/item`을 차단하지만 `Allow: /shop/public/`은 크롤러가 `/shop/public/catalog`에 접근하도록 허용합니다. 빈 `Disallow:`는 제한을 적용하지 않습니다.

별표는 0개 이상의 문자와 일치하며 마지막 달러 기호는 끝을 지정합니다. 따라서 `Disallow: /*.pdf$`는 `/guide.pdf`를 차단하지만 `/guide.pdf?v=2`와는 일치하지 않습니다. 테스터는 최대 500 KiB를 허용하며 `User-agent`, `Allow`, `Disallow`를 평가합니다. `Sitemap` 같은 다른 필드는 크롤링 허용 여부를 결정하지 않습니다.

## 차단된 페이지도 검색에 표시될 수 있나요?

네. 검색엔진은 링크를 통해 URL을 발견할 수 있습니다. robots.txt로 차단된 크롤러는 일반적으로 페이지의 `noindex` 지시문을 읽을 수 없습니다. 비공개 콘텐츠는 인증으로 보호하세요. 일치 규칙은 [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)와 [Google 예시](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)를 참고하세요.
