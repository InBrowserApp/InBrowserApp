import {
  VideoClip,
  type ClipProps,
} from "@workspace/ui/components/tool/video-clip/index"
import { convertVideo } from "./convert"
export type Messages = typeof import("./messages/en.json")
export default function VideoToGif(props: ClipProps) {
  return <VideoClip {...props} format="gif" convertVideo={convertVideo} />
}
