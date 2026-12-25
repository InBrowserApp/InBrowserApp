## Does a version satisfy an npm dependency?

Enter the range from a dependency or peer dependency in `package.json`, without the surrounding quotes. Paste one full version per line. For example, `^1.2.3` accepts `1.2.3` and `1.10.0` but excludes `2.0.0`. With those three versions, the highest match is `1.10.0`.

The checker uses npm’s node-semver library in your browser. It checks only the versions you enter, including private builds. It does not contact the registry or predict which release a lockfile will install. Copying matches keeps the input order and any build metadata. If two versions have equal precedence, the first one wins the tie.

## Read caret, tilde and compound ranges

- **Caret** permits changes to the right of the first nonzero component. For example, `^0.2.3` accepts `0.2.9` but excludes `0.3.0`.
- **Tilde** allows patch updates when the minor version is specified. The range `~1.2.3` stops before `1.3.0`.
- **Spaces** combine conditions. The range `>=1.2.0 <2.0.0` requires both comparisons to hold. Use `||` for alternatives, as in `1.x || 3.x`.
- **Hyphen** ranges include both full endpoints, as in `1.2.3 - 2.0.0`. Use `*` to check all stable versions.

## Why is a prerelease excluded?

npm normally skips prereleases. The range `>=1.2.3-beta.1 <2.0.0` admits `1.2.3-beta.2` but skips `1.3.0-beta.1` because its base version differs. An expanded upper bound such as `<2.0.0-0` excludes even the earliest prerelease of the next major version.

Build metadata such as `+build.7` does not affect precedence. A tag such as `latest` is not a version. To inspect a manifest, open the [JSON Formatter](/tools/json-formatter/). To compare dependencies in two software inventories, use [SBOM Diff](/tools/sbom-diff/).
