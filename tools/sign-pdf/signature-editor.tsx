import { useRef, useState, type PointerEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { ImageUp, Pencil, Plus, Text, Upload } from "@workspace/ui/icons"
import {
  signatureImage,
  typedSignature,
  uploadedSignature,
} from "./signature-image"
import type { Messages, SignatureImage } from "./types"

type Point = { x: number; y: number }

function point(event: PointerEvent<HTMLCanvasElement>): Point {
  const canvas = event.currentTarget
  const bounds = canvas.getBoundingClientRect()
  return {
    x: ((event.clientX - bounds.left) * canvas.width) / bounds.width,
    y: ((event.clientY - bounds.top) * canvas.height) / bounds.height,
  }
}

export function SignatureEditor({
  messages,
  canPlace,
  onPlace,
}: {
  messages: Messages
  canPlace: boolean
  onPlace: (image: SignatureImage) => void
}) {
  const pad = useRef<HTMLCanvasElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const stroke = useRef<{ pointer: number; point: Point } | null>(null)
  const [mode, setMode] = useState("draw")
  const [drawn, setDrawn] = useState(false)
  const [name, setName] = useState("")
  const [image, setImage] = useState<SignatureImage | null>(null)
  const [imageError, setImageError] = useState(false)
  const [readingImage, setReadingImage] = useState(false)

  function startStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0 || stroke.current) return
    const canvas = event.currentTarget
    const start = point(event)
    const context = canvas.getContext("2d")!
    canvas.setPointerCapture(event.pointerId)
    stroke.current = { pointer: event.pointerId, point: start }
    context.fillStyle = "#172033"
    context.beginPath()
    context.arc(start.x, start.y, 4, 0, Math.PI * 2)
    context.fill()
    setDrawn(true)
  }

  function continueStroke(event: PointerEvent<HTMLCanvasElement>) {
    const current = stroke.current
    if (current?.pointer !== event.pointerId) return
    const next = point(event)
    const context = event.currentTarget.getContext("2d")!
    context.strokeStyle = "#172033"
    context.lineWidth = 8
    context.lineCap = "round"
    context.beginPath()
    context.moveTo(current.point.x, current.point.y)
    context.lineTo(next.x, next.y)
    context.stroke()
    current.point = next
  }

  function clear() {
    const canvas = pad.current!
    canvas.getContext("2d")!.clearRect(0, 0, canvas.width, canvas.height)
    setDrawn(false)
  }

  async function chooseImage(file: File) {
    setImageError(false)
    setReadingImage(true)
    try {
      const result = await uploadedSignature(file)
      if (result) setImage(result)
      else setImageError(true)
    } catch {
      setImageError(true)
    } finally {
      setReadingImage(false)
    }
  }

  function place() {
    const signature =
      mode === "draw"
        ? signatureImage(pad.current!.getContext("2d")!)
        : mode === "type"
          ? typedSignature(name)
          : image
    if (signature) onPlace(signature)
  }

  const ready = mode === "draw" ? drawn : mode === "type" ? name.trim() : image

  return (
    <Card className="min-w-0 gap-4 py-4">
      <CardHeader className="px-4">
        <CardTitle className="flex items-center gap-2">
          <Pencil className="size-4 text-muted-foreground" aria-hidden="true" />
          {messages.signature}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-4">
        <Tabs value={mode} onValueChange={setMode} className="gap-3">
          <TabsList className="grid h-auto w-full grid-cols-3">
            <TabsTrigger
              className="h-auto min-h-10 flex-col px-1.5 py-1.5 whitespace-normal"
              value="draw"
            >
              <Pencil className="size-4" aria-hidden="true" />
              {messages.draw}
            </TabsTrigger>
            <TabsTrigger
              className="h-auto min-h-10 flex-col px-1.5 py-1.5 whitespace-normal"
              value="type"
            >
              <Text className="size-4" aria-hidden="true" />
              {messages.type}
            </TabsTrigger>
            <TabsTrigger
              className="h-auto min-h-10 flex-col px-1.5 py-1.5 whitespace-normal"
              value="image"
            >
              <ImageUp className="size-4" aria-hidden="true" />
              {messages.image}
            </TabsTrigger>
          </TabsList>
          <TabsContent
            forceMount
            value="draw"
            className="space-y-2 data-[state=inactive]:hidden"
          >
            <div className="overflow-hidden rounded-md border bg-white">
              <canvas
                ref={pad}
                width={960}
                height={360}
                role="img"
                aria-label={messages.drawHint}
                className="block h-auto w-full cursor-crosshair touch-none"
                onPointerDown={startStroke}
                onPointerMove={continueStroke}
                onLostPointerCapture={() => {
                  stroke.current = null
                }}
              />
            </div>
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {messages.drawHint}
              </p>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={!drawn}
                onClick={clear}
              >
                {messages.clear}
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="type" className="space-y-2">
            <Label htmlFor="signature-name">{messages.name}</Label>
            <Input
              id="signature-name"
              autoComplete="off"
              dir="auto"
              value={name}
              onChange={(event) => setName(event.currentTarget.value)}
            />
            {name.trim() && (
              <p
                dir="auto"
                className="grid min-h-16 place-items-center rounded-md border bg-white px-3 py-2 text-center text-xl break-all text-[#172033] italic"
                style={{ fontFamily: "cursive" }}
              >
                {name.trim()}
              </p>
            )}
          </TabsContent>
          <TabsContent value="image" className="space-y-2">
            <input
              ref={picker}
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                if (file) void chooseImage(file)
                event.currentTarget.value = ""
              }}
            />
            <Button
              type="button"
              variant="outline"
              className="h-auto min-h-10 w-full whitespace-normal"
              disabled={readingImage}
              onClick={() => picker.current?.click()}
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {messages.chooseImage}
            </Button>
            {image && (
              <div className="grid place-items-center rounded-md border bg-white p-3">
                <img
                  src={image.url}
                  alt={messages.signature}
                  className="max-h-24 max-w-full"
                />
              </div>
            )}
            {imageError && (
              <p role="alert" className="text-sm text-destructive">
                {messages.imageError}
              </p>
            )}
          </TabsContent>
        </Tabs>
        <Button
          type="button"
          disabled={!ready || !canPlace || readingImage}
          onClick={place}
        >
          <Plus data-icon="inline-start" aria-hidden="true" />
          {messages.add}
        </Button>
      </CardContent>
    </Card>
  )
}
