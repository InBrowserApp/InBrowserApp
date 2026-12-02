import { openLocalMedia } from "@workspace/local-media"

type Stream = {
  codec_type: string
  codec_name?: string
  pix_fmt?: string
  disposition?: { attached_pic: number }
}

type Probe = { streams: Stream[]; format?: { format_name?: string } }

export async function convertMov(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probeFile = "source.json"
    // Read the report because this WASM build can return -1 on success.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "format=format_name:stream=codec_type,codec_name,pix_fmt:stream_disposition=attached_pic",
      "-of",
      "json",
      input,
      "-o",
      probeFile,
    ])
    const { streams, format } = JSON.parse(
      (await ffmpeg.readFile(probeFile, "utf8")) as string
    ) as Probe
    const video = streams.find(
      (track) =>
        track.codec_type === "video" && !track.disposition?.attached_pic
    )
    if (!format?.format_name?.split(",").includes("mov") || !video)
      throw new Error("Missing QuickTime video")

    const videoCopied =
      video.codec_name === "hevc" ||
      (video.codec_name === "h264" && video.pix_fmt === "yuv420p")
    // Let the muxer preserve the source's HEVC sample entry (hvc1 or hev1).
    const videoArgs = videoCopied
      ? ["-c:v", "copy"]
      : [
          "-c:v",
          "libx264",
          "-preset",
          "veryfast",
          "-crf",
          "20",
          "-vf",
          "pad=ceil(iw/2)*2:ceil(ih/2)*2",
          "-pix_fmt",
          "yuv420p",
          "-fps_mode",
          "vfr",
        ]
    const audioArgs = streams
      .filter((track) => track.codec_type === "audio")
      .flatMap((track, index) =>
        track.codec_name === "aac" ? [] : [`-c:a:${index}`, "aac"]
      )
    const output = "converted.mp4"
    const result = await ffmpeg.exec([
      "-i",
      input,
      "-map",
      "0:V:0",
      "-map",
      "0:a?",
      ...videoArgs,
      "-c:a",
      "copy",
      ...audioArgs,
      "-movflags",
      "+faststart",
      output,
    ])
    if (result !== 0) throw new Error("Could not write MP4")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return { blob: new Blob([bytes], { type: "video/mp4" }), videoCopied }
  } finally {
    close()
  }
}
