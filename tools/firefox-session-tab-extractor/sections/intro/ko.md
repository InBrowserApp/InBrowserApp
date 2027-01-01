## Firefox 세션 백업 찾기

Firefox를 시작했을 때 이전 탭이 보이지 않으면 먼저 ‘기록 → 이전 세션 복원’을 시도하세요. 백업이 있고 현재 창을 유지하고 싶다면 저장된 주소를 북마크로 추출할 수 있습니다. 이 도구는 선택한 파일만 읽으며 Firefox 프로필을 변경하지 않습니다.

데스크톱용 Firefox 주소 표시줄에 `about:support`를 입력하고 프로필 폴더를 여세요. `sessionstore-backups` 폴더에서 `recovery.jsonlz4`, `recovery.baklz4`, `previous.jsonlz4` 등의 파일을 찾으세요. Firefox를 종료한 상태라면 프로필 폴더에 `sessionstore.jsonlz4`도 있을 수 있습니다. 새 세션이 백업을 덮어쓸 수 있으므로 Firefox를 다시 시작하기 전에 파일을 안전한 곳에 복사하세요.

## 어떤 탭의 주소를 추출할 수 있나요?

복사한 파일 하나 또는 압축하지 않은 JSON 형식의 Firefox 세션 파일을 선택하세요. 미리보기에는 최대 20개의 탭이 표시됩니다. 저장된 창마다 `Firefox 1`처럼 번호가 붙은 폴더가 만들어집니다. 한 탭에서 A, B, C를 차례로 방문하고 B로 돌아왔다면 B만 표시됩니다. 두 탭에서 B를 열어 두었다면 북마크가 두 개 생깁니다.

HTTP 및 HTTPS 링크를 탭 순서대로 내보냅니다. 브라우저 내부 페이지, 로컬 파일, 로그인 정보가 포함된 URL은 건너뜁니다. 닫은 탭과 창, 사생활 보호 창, 각 탭의 나머지 방문 기록은 제외됩니다. HTML로는 로그인 상태, 양식 입력 내용, 탭 그룹을 복원할 수 없습니다.

## 추출한 주소로 페이지 열기

`bookmarks.html`을 다운로드하세요. Firefox에서 ‘북마크 관리 → 가져오기 및 백업 → HTML에서 북마크 가져오기’를 선택하세요. 가져올 때마다 북마크가 추가되므로 두 번 가져오면 중복됩니다. 페이지 제목과 URL에 개인 정보가 포함될 수 있으니 백업과 HTML 파일은 비공개로 보관하세요.

`bookmarkbackups` 폴더의 파일에는 저장한 북마크가 들어 있고 열려 있던 탭 정보는 없습니다. 이 파일은 [Firefox 북마크 HTML 변환기](/ko/tools/firefox-bookmarks-to-html-converter/)로 변환하세요. 추출한 링크를 스프레드시트에서 사용하려면 다운로드한 HTML을 [북마크 CSV 변환기](/ko/tools/bookmarks-to-csv-converter/)로 변환하세요.
