export function opacityRows(source: ImageData, percent: number) {
  return (output: ImageData, top: number) => {
    const start = top * source.width * 4
    const data = output.data
    data.set(source.data.subarray(start, start + data.length))
    for (let i = 3; i < data.length; i += 4)
      data[i] = Math.round((data[i]! * percent) / 100)
  }
}
