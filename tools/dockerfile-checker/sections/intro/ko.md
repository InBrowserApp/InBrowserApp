## Dockerfile 검사 방법

Dockerfile을 붙여 넣거나 **파일 열기**를 선택한 다음 **Dockerfile 검사**를 선택하세요. 검사 결과를 선택하면 해당 줄과 열로 이동합니다. **예제 불러오기**는 오류와 경고가 포함된 Dockerfile을 제공하므로 검사 과정을 시험해 볼 수 있습니다. 검사는 브라우저에서 실행됩니다.

## 오류와 경고 이해하기

오류는 `FROM` 명령어 누락, 인식할 수 없는 명령어, 잘못된 인자 등의 문제를 표시합니다. 예를 들어 `COPY`에는 원본과 대상이 필요합니다. 경고에는 `MAINTAINER`처럼 지원 중단 예정인 명령어와 `CMD`처럼 반복된 명령어가 포함됩니다. 각 단계에 적절한 `CMD`를 하나만 남기고 이미지 메타데이터에는 `LABEL`을 사용하세요. 옵션 경고가 표시되면 해당 옵션을 지원하는 Dockerfile 구문 버전을 확인하세요. 결과에는 번역된 설명과 함께 파서의 원본 진단도 표시됩니다.

## 멀티스테이지 Dockerfile 검사하기

각 `FROM`은 빌드 단계를 시작합니다. `AS`를 사용할 때 각 단계에 고유한 이름을 지정하면 `COPY --from=build` 같은 참조로 원하는 단계를 식별할 수 있습니다. 검사기는 제출된 텍스트의 명령어와 인자를 살펴봅니다. Docker는 이 명령어가 참조하는 이름 있는 빌드 컨텍스트, 베이스 이미지 및 파일도 확인할 수 있습니다. [Dockerfile 참조](https://docs.docker.com/reference/dockerfile/)

## Docker로 프로젝트 검사하기

프로젝트 디렉터리에서 `docker build --check .`를 실행하면 프로젝트의 빌드 컨텍스트와 Dockerfile 구문 버전을 사용해 BuildKit 검사를 실행합니다. 다른 Dockerfile 이름을 사용한다면 `docker build --check -f Dockerfile.dev .`를 사용하세요. 이를 통해 `.dockerignore`에서 제외된 원본처럼 컨텍스트에 따라 달라지는 문제를 찾을 수 있습니다. [Docker 빌드 검사](https://docs.docker.com/build/checks/)
