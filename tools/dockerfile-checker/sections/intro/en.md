## How to check a Dockerfile

Paste the Dockerfile or select **Open file**, then choose **Check Dockerfile**. Select a finding to jump to its line and column. **Load example** provides a Dockerfile with an error and a warning so you can try the workflow. The check runs in your browser.

## Read errors and warnings

Errors flag issues such as a missing `FROM` instruction, an unrecognized instruction, or invalid arguments. For example, `COPY` needs a source and a destination. Warnings include deprecated instructions such as `MAINTAINER` and repeated instructions such as `CMD`. Keep the right `CMD` for each stage and use `LABEL` for image metadata. Option warnings are a cue to check which Dockerfile syntax version supports a flag. The results include the parser's original diagnostic alongside the localized explanation.

## Check a multi-stage Dockerfile

Each `FROM` starts a build stage. Give stages unique names when you use `AS`, so a reference such as `COPY --from=build` can identify the intended stage. The checker inspects the instructions and their arguments in the submitted text. Docker can also resolve named build contexts, base images, and files referenced by those instructions. [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)

## Check the project with Docker

Run `docker build --check .` from your project directory to run BuildKit's checks with the build context and Dockerfile syntax version used by your project. For another Dockerfile name, use `docker build --check -f Dockerfile.dev .`. This can identify context-dependent problems, such as a source excluded by `.dockerignore`. [Docker build checks](https://docs.docker.com/build/checks/)
