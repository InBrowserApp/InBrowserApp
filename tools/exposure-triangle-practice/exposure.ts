export type Settings = Readonly<{
  aperture: number
  shutter: number
  iso: number
}>

export const apertureOptions = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16]
export const shutterOptions = [
  1, 2, 4, 8, 15, 30, 60, 125, 250, 500, 1000, 2000,
]
export const isoOptions = [100, 200, 400, 800, 1600, 3200, 6400]

type Exercise = Readonly<{
  lightEv: number
  initial: Settings
  meetsGoal: (settings: Settings) => boolean
}>

export const exercises = {
  sports: {
    lightEv: 15,
    initial: { aperture: 11, shutter: 125, iso: 100 },
    meetsGoal: ({ shutter }) => shutter >= 500,
  },
  portrait: {
    lightEv: 9,
    initial: { aperture: 5.6, shutter: 125, iso: 400 },
    meetsGoal: ({ aperture }) => aperture <= 2.8,
  },
  night: {
    lightEv: 6,
    initial: { aperture: 5.6, shutter: 30, iso: 1600 },
    meetsGoal: ({ iso }) => iso <= 400,
  },
} satisfies Record<string, Exercise>

export type Scene = keyof typeof exercises

export function evaluateExposure(scene: Scene, settings: Settings) {
  const exercise = exercises[scene]
  const { aperture, shutter, iso } = settings
  const settingsEv = Math.log2(aperture ** 2 * shutter * (100 / iso))
  const offset = exercise.lightEv - settingsEv
  const meter = offset < -1 / 3 ? "under" : offset > 1 / 3 ? "over" : "matched"
  return { offset, meter, goalMet: exercise.meetsGoal(settings) } as const
}
