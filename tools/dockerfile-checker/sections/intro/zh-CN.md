## 如何检查 Dockerfile

粘贴 Dockerfile 或选择**打开文件**，然后选择**检查 Dockerfile**。选择一条检查结果，即可跳转到对应的行和列。**加载示例**会提供一个包含错误和警告的 Dockerfile，方便你体验检查流程。检查在浏览器中运行。

## 理解错误和警告

错误会标出缺少 `FROM` 指令、无法识别的指令或无效参数等问题。例如，`COPY` 需要源路径和目标路径。警告包括 `MAINTAINER` 等已弃用的指令，以及 `CMD` 等重复指令。为每个阶段保留正确的 `CMD`，并使用 `LABEL` 设置镜像元数据。选项警告提示你检查哪个 Dockerfile 语法版本支持该选项。结果同时显示本地化说明和解析器的原始诊断信息。

## 检查多阶段 Dockerfile

每条 `FROM` 都会启动一个构建阶段。使用 `AS` 时，请为各阶段指定唯一名称，以便 `COPY --from=build` 这样的引用能够识别预期的阶段。检查器会检查提交文本中的指令及其参数。Docker 还可以解析命名构建上下文、基础镜像以及这些指令引用的文件。[Dockerfile 参考](https://docs.docker.com/reference/dockerfile/)

## 使用 Docker 检查项目

在项目目录中运行 `docker build --check .`，使用项目的构建上下文和 Dockerfile 语法版本运行 BuildKit 检查。如果 Dockerfile 使用其他名称，请运行 `docker build --check -f Dockerfile.dev .`。这可以发现依赖构建上下文的问题，例如被 `.dockerignore` 排除的源文件。[Docker 构建检查](https://docs.docker.com/build/checks/)
