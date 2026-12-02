// Each outline is drawn about its center in the same coordinate system as the board.
export const equipment = {
  beaker: {
    width: 80,
    height: 94,
    outline:
      "M-37-44H38L31-36V38Q31 44 25 44H-27Q-33 44-33 38V-35Z M11-25H28M18-12H28M11 1H28M18 14H28M11 27H28",
    fill: "M-31 9Q-15 4 0 9T29 9V38Q29 42 25 42H-27Q-31 42-31 38Z",
  },
  flask: {
    width: 104,
    height: 122,
    outline:
      "M-15-57H15M-12-57V-12L-47 43Q-57 57-42 57H42Q57 57 47 43L12-12V-57 M20 13H33M26 25H40",
    fill: "M-35 29Q-17 22 0 27T35 29L47 48Q51 55 42 55H-42Q-51 55-47 48Z",
  },
  testTube: {
    width: 38,
    height: 116,
    outline: "M-18-55H18 M-14-55V40Q-14 55 0 55T14 40V-55",
    fill: "M-12 12Q0 7 12 12V40Q12 53 0 53T-12 40Z",
  },
  funnel: {
    width: 88,
    height: 100,
    outline: "M-41-47H41 M-39-47L-6 1V48H6V1L39-47 M-32-38H28 L4-1",
  },
  stand: {
    width: 172,
    height: 310,
    outline: "M-82 140H46V151H-82Z M-48 140V-151H-40V140 M-63 140H-28",
  },
  clamp: {
    width: 158,
    height: 33,
    outline:
      "M-77-11H-64V7H-77Z M-64-4H30 M-64 3H30 M30-4Q40-13 53-13H77M30 3Q40 13 53 13H77 M77-16V-10M77 10V16",
  },
  burette: {
    width: 56,
    height: 198,
    outline:
      "M-9-96H9 M-7-96V64L0 73 7 64V-96 M0 73V96 M-25 70H25M-13 64V76M13 64V76 M0-78H7M2-64H7M0-50H7M2-36H7M0-22H7M2-8H7M0 6H7M2 20H7M0 34H7M2 48H7",
    fill: "M-5-44H5V63L0 70-5 63Z",
  },
  burner: {
    width: 85,
    height: 108,
    outline:
      "M-39 40H39V51H-39Z M-12 40V-49H12V40 M-16-49H16 M-12 17H12 M12 31H37V37H12 M-6 24H6",
  },
  cylinder: {
    width: 60,
    height: 144,
    outline:
      "M-18-68H21 M-15-68V52H15V-68 M-29 52H29V69H-29Z M3-50H14M7-37H14M3-24H14M7-11H14M3 2H14M7 15H14M3 28H14M7 41H14",
    fill: "M-13-6Q0-11 13-6V50H-13Z",
  },
} as const

export type Equipment = keyof typeof equipment
