# chdman engine provenance

The converter uses the Discpress v2.0.1 release of chdman 0.289. The portable
(non-SIMD) WebAssembly build works without any separate installation. The
upstream source, including changes to chdman, is pinned at commit
`49854c144a41633f4c0c0c2125b2670d6b31f8cc`. [Source](https://github.com/PowerBeef/discpress/tree/49854c144a41633f4c0c0c2125b2670d6b31f8cc)

To reproduce the assets, download `discpress.html` and `discpress.html.sha256`
from the release and check the SHA-256. The HTML digest is
`45565c5cedf4a29819d7f217c83e9eb29b778e5ce097593d38a19802dd1894c3`.
[Discpress v2.0.1 release](https://github.com/PowerBeef/discpress/releases/tag/v2.0.1)

Extract the text inside the `worker-src` script element verbatim to
`chdman-worker.js`. Base64-decode and then gzip-decompress the text inside
`wasm-base` to `chdman.wasm`. These are the embedded engine assets read by
upstream's extraction script. [Upstream extractor](https://github.com/PowerBeef/discpress/blob/v2.0.1/scripts/extract-build.py)

```text
50cbc8721f59affe9c86c11b460ae0a5a7dad9df8f1f6797ed84c91877d89f23  chdman-worker.js
ea02753f831875f4686ce2cca3b7c976f09bfa19872d8df62db05ac65798c6f1  chdman.wasm
```

The application links to [the bundled licenses](LICENSES.txt). The local
converter uses only the worker and the WebAssembly engine.
