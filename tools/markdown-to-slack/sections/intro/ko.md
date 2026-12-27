## Slack 앱 알림 서식 지정

릴리스 노트, 이슈 또는 보고서의 Markdown을 붙여 넣으세요. mrkdwn을 허용하는 Slack API 필드에 사용할 텍스트를 복사하거나 **Section JSON**을 선택해 단일 Block Kit section을 얻으세요. 이 객체를 페이로드의 `blocks` 배열에 추가합니다. 변환은 로컬에서 실행되며 메시지를 게시하거나 링크를 열지 않습니다.

Slack은 위치에 따라 다른 형식을 사용합니다. 메시지 작성창에는 API 구문이 그대로 표시될 수 있습니다. 앱에서 이미 [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/)을 사용한다면 표준 Markdown을 직접 사용할 수 있습니다.

## mrkdwn에서 무엇이 바뀌나요?

- `**Ready**`는 `*Ready*`가 됩니다. 제목은 굵은 줄이 되고, 기울임은 밑줄, 취소선은 양쪽에 물결표 하나씩 사용합니다.
- `[Docs](https://example.org/guide)`는 `<https://example.org/guide|Docs>`가 됩니다. HTTP, HTTPS, mailto 링크는 Slack 구문을 사용합니다. 상대 링크를 클릭하려면 절대 URL이 필요합니다.
- 목록에는 글머리 기호, 숫자 또는 작업 기호를 사용합니다. 표는 코드 블록의 일반 텍스트로 바뀝니다. 이미지는 대체 텍스트와 링크를 사용합니다. 원시 HTML은 텍스트로 표시됩니다.

변환기는 `<@U123>` 같은 텍스트가 수동 멘션이 되지 않도록 리터럴 `&`, `<`, `>`를 이스케이프합니다. Slack에 모든 Markdown 기능과 정확히 일치하는 기능이 있는 것은 아닙니다. 전송하기 전에 중첩된 강조, 리터럴 서식 문자, 백틱이 포함된 코드를 확인하세요.

## section의 길이 제한은 얼마인가요?

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/)은 최대 3,000자의 텍스트를 허용합니다. 카운터는 JSON 인코딩 전에 이스케이프 시퀀스를 포함한 변환된 mrkdwn을 셉니다. JSON 옵션은 자동 파싱을 제한하도록 `verbatim`을 `true`로 설정합니다. 자세한 내용은 [Slack 텍스트 서식](https://docs.slack.dev/messaging/formatting-message-text/)을 참고하세요.

긴 메시지는 Markdown을 문단 경계에서 나누세요. 일반 텍스트가 필요하면 [Markdown 텍스트 변환기](/ko/tools/markdown-to-text-converter/)를 사용하거나 [Markdown 미리보기](/ko/tools/markdown-previewer/)에서 원본을 확인하세요.
