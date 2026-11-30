import type { ProjectFile } from "./core/check-links"

export const sampleProject: ProjectFile[] = Object.entries({
  "README.md": [
    "# Project",
    "",
    "- [Install the project](docs/start.md#installation)",
    "- [Old documentation](docs/old.md)",
    "- [Troubleshooting](docs/start.md#troubleshooting)",
    "- [Website](https://example.com)",
    "",
    "![Project logo](assets/logo.png)",
  ].join("\n"),
  "docs/start.md": [
    "# Getting started",
    "",
    "## Installation",
    "",
    "[Back to the README](../README.md)",
    "",
    "![Setup screenshot](../assets/setup.png)",
  ].join("\n"),
  "assets/logo.png": "",
}).map(([path, source]) => ({ path, read: async () => source }))
