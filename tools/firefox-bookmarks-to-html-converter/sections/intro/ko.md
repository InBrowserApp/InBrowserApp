## 백업 찾기

Firefox의 `about:support`에서 프로필 폴더를 열고 `bookmarkbackups`에서 `bookmarks-2026-04-15_120_example.jsonlz4` 같은 파일을 찾으세요. 시작 전에 백업을 복사하세요. 수동 백업 `.json`도 사용할 수 있습니다. `recovery.jsonlz4`는 탭이 담긴 세션 파일이라 사용할 수 없습니다.

## 변환 및 가져오기

백업을 선택하거나 놓고 개수와 미리보기를 확인한 후 HTML을 다운로드하세요. 미리보기는 최대 20개지만 지원되는 모든 링크와 중복 항목, 폴더 계층이 유지됩니다. Firefox에서 **북마크 관리 → 가져오기 및 백업 → HTML에서 북마크 가져오기**를 선택하세요. [HTML 가져오기](https://support.mozilla.org/ko/kb/import-bookmarks-html-file)는 북마크를 추가하고 [복원](https://support.mozilla.org/ko/kb/restore-bookmarks-from-backup-or-move-them)은 기존 북마크를 대체합니다. 두 번 가져오면 중복될 수 있습니다. Chrome과 Edge에서도 가져올 수 있습니다.

## 보존되는 내용

폴더 순서, 제목, HTTP 및 HTTPS 주소와 유효한 Firefox 생성 날짜가 보존됩니다. 구분선, 내부 검색, 다른 URL 스킴, 인증 정보가 포함된 링크는 건너뛰며 태그, 키워드, 아이콘은 제외합니다. 파일은 로컬에서 처리됩니다. 주소에 개인 정보나 접근 토큰이 있을 수 있으므로 두 파일을 안전하게 보관하세요.

스프레드시트에서 확인하려면 다운로드한 HTML을 [북마크 CSV 변환기](../bookmarks-to-csv-converter/)에 사용하세요. Chromium의 `Bookmarks` 또는 `Bookmarks.bak`에는 [Chrome 북마크 HTML 변환기](../chrome-bookmarks-to-html-converter/)를 사용하세요.
