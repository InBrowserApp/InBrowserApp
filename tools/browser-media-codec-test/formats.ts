const videoFormats = [
  {
    name: "MP4 · H.264 + AAC",
    mime: 'video/mp4; codecs="avc1.42E01E,mp4a.40.2"',
  },
  { name: "MP4 · HEVC", mime: 'video/mp4; codecs="hvc1.1.6.L93.B0"' },
  { name: "MP4 · AV1", mime: 'video/mp4; codecs="av01.0.08M.08"' },
  { name: "WebM · VP8", mime: 'video/webm; codecs="vp8"' },
  { name: "WebM · VP9", mime: 'video/webm; codecs="vp9"' },
  { name: "WebM · AV1", mime: 'video/webm; codecs="av01.0.08M.08"' },
]

const audioFormats = [
  { name: "MP3", mime: "audio/mpeg" },
  { name: "MP4 · AAC", mime: 'audio/mp4; codecs="mp4a.40.2"' },
  { name: "WebM · Opus", mime: 'audio/webm; codecs="opus"' },
  { name: "Ogg · Opus", mime: 'audio/ogg; codecs="opus"' },
  { name: "Ogg · Vorbis", mime: 'audio/ogg; codecs="vorbis"' },
  { name: "FLAC", mime: "audio/flac" },
  { name: "WAV · PCM", mime: 'audio/wav; codecs="1"' },
]

export { audioFormats, videoFormats }
