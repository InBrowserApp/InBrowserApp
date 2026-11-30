# Browser DWG engine

ACadSharp 3.8.35 reads DWG and writes ASCII DXF using .NET 10.0.15
WebAssembly. Both run locally in the drawing worker. The website loads the
engine only after a DWG is selected.

Run `dotnet workload install wasm-tools` and `bash refresh.sh` here using
.NET SDK 10.0.404 to regenerate the assets in
`apps/web/public/dwg-engine/v1/`. The SDK and NuGet package versions are pinned
in this directory. ACadSharp is kept by the trimmer because it uses reflection.
The example `bracket.dwg` is a DWG version of the repository's DXF bracket
drawing, written with ACadSharp 3.8.35.

Third-party terms are available at `/licenses/dwg-engine.txt`.
