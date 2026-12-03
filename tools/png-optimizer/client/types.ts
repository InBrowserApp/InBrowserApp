import type messages from "../messages/en.json"
import type { PngOptimizationResult } from "../core/png-optimizer"

export type PngOptimizerMessages = typeof messages

export type Outcome = Readonly<
  | { result: PngOptimizationResult; error?: never }
  | { result?: never; error: string }
>
