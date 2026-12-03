import { getLayerImageData, initializeCanvas, writePsd } from "ag-psd"
import { expect, test } from "vitest"
import { readDesign } from "./model"

const imageData = {
  width: 2,
  height: 1,
  data: new Uint8ClampedArray([90, 40, 30, 255, 0, 0, 0, 0]),
}

initializeCanvas(
  () => document.createElement("canvas"),
  (width, height) =>
    ({
      width,
      height,
      data: new Uint8ClampedArray(width * height * 4),
    }) as ImageData
)

test("reads Photoshop layer order, nested groups, and hidden transparent pixels", () => {
  const data = writePsd({
    width: 2,
    height: 1,
    imageData,
    children: [
      { name: "Background", imageData },
      {
        name: "Brand assets",
        children: [
          { name: " Unused " },
          { name: "标志", hidden: true, imageData },
        ],
      },
    ],
  })

  const { psd, layers, exportable } = readDesign(data)
  const size = { width: 2, height: 1 }
  expect(psd).toMatchObject(size)
  expect(layers).toEqual([
    {
      id: 1,
      name: "Brand assets",
      hidden: false,
      children: [
        { id: 2, name: "标志", hidden: true, size },
        { id: 3, name: "Unused", hidden: false },
      ],
    },
    { id: 4, name: "Background", hidden: false, size },
  ])
  expect([...exportable.keys()]).toEqual([2, 4])
  expect(getLayerImageData(exportable.get(2)!)?.data).toEqual(imageData.data)
})

test("rejects a different file format even if the file was named .psd", () => {
  expect(() => readDesign(new ArrayBuffer(3))).toThrow(
    "Expected a PSD document"
  )
  const largeDocument = writePsd(
    { width: 2, height: 1, imageData },
    { psb: true }
  )
  expect(() => readDesign(largeDocument)).toThrow("Expected a PSD document")
})
