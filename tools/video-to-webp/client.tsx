import {
  VideoClip,
  type ClipProps,
} from "@workspace/ui/components/tool/video-clip/index"
import { convertVideo } from "./convert"
export type Messages = typeof import("./messages/en.json")
export default function VideoToWebp(props: ClipProps) {
  return <VideoClip {...props} format="webp" convertVideo={convertVideo} />
}
