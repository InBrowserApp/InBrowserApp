import model from "./examples/cargo-crate.obj?raw"
import materials from "./examples/cargo-crate.mtl?raw"
import woodUrl from "./examples/wood.png?url"

export async function texturedExample() {
  const wood = await fetch(woodUrl)
  if (!wood.ok) throw new Error("Could not open the sample texture")
  return [
    new File([model], "cargo-crate.obj"),
    new File([materials], "cargo-crate.mtl"),
    new File([await wood.blob()], "wood.png", { type: "image/png" }),
  ]
}
