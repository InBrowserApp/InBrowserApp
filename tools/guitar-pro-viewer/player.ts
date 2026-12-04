import {
  AlphaTabApi,
  FontFileFormat,
  PlayerMode,
  ScrollMode,
  Settings,
  synth,
} from "@coderline/alphatab"
import font from "@coderline/alphatab/font/Bravura.woff2?url"
import soundFont from "@coderline/alphatab/soundfont/sonivox.sf3?url"

export const playingState = synth.PlayerState.Playing

export function createPlayer(host: HTMLElement, preview: HTMLElement) {
  const settings = new Settings()
  settings.core.smuflFontSources = new Map([[FontFileFormat.Woff2, font]])
  settings.player.playerMode = PlayerMode.EnabledSynthesizer
  settings.player.soundFont = soundFont
  settings.player.scrollElement = preview
  settings.player.scrollMode = ScrollMode.OffScreen
  return new AlphaTabApi(host, settings)
}
