import { createBoxBlur } from "@tool/image-redactor/blur"
export function blurRows(source: ImageData, radius: number) {
  const write = createBoxBlur(source.data, source.width, source.height, radius)
  return (output: ImageData) => write(output.data)
}
