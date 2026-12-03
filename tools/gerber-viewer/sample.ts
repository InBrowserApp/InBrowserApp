function at(x: number, y: number) {
  return `X${Math.round(x * 1000000)}Y${Math.round(y * 1000000)}`
}

function trace(points: number[][]) {
  return points
    .map(([x, y], index) => `${at(x!, y!)}D0${index ? 1 : 2}*`)
    .join("\n")
}

function gerber(fileFunction: string, apertures: string, drawing: string) {
  return [
    "%FSLAX36Y36*%",
    "%MOMM*%",
    `%TF.FileFunction,${fileFunction}*%`,
    apertures,
    "G01*",
    drawing,
    "M02*",
  ].join("\n")
}

function file(name: string, content: string) {
  return new File([content], name)
}

export function sampleFiles() {
  const holes = [
    [4, 4],
    [56, 4],
    [56, 36],
    [4, 36],
  ]
  const pins = Array.from({ length: 8 }, (_, index) => [49, 10 + index * 2.54])
  const flash = (points: number[][]) =>
    points.map(([x, y]) => `${at(x!, y!)}D03*`).join("\n")
  const pads = Array.from({ length: 8 }, (_, index) => [22 + index * 2.1, 23])
  const morePads = pads.map(([x]) => [x!, 15])
  const traces = pins.map(([, y], index) => {
    const padX = pads[index]![0]!
    return trace([
      [49, y!],
      [43 - index * 0.8, y!],
      [38 - index * 0.8, 23 + index],
      [padX, 23 + index],
      [padX, 23],
    ])
  })

  return [
    file(
      "Sensor-Edge_Cuts.gbr",
      gerber(
        "Profile,NP",
        "%ADD10C,0.18*%",
        "D10*\n" +
          trace([
            [2, 0],
            [58, 0],
            [60, 2],
            [60, 38],
            [58, 40],
            [2, 40],
            [0, 38],
            [0, 2],
            [2, 0],
          ])
      )
    ),
    file(
      "Sensor-F_Cu.gbr",
      gerber(
        "Copper,L1,Top",
        "%ADD10C,0.25*%\n%ADD11R,0.95X1.7*%\n%ADD12C,1.85*%\n%ADD13C,4.2*%",
        [
          "D10*",
          ...traces,
          "D11*",
          flash([...pads, ...morePads]),
          "D12*",
          flash(pins),
          "D13*",
          flash(holes),
        ].join("\n")
      )
    ),
    file(
      "Sensor-B_Cu.gbr",
      gerber(
        "Copper,L2,Bot",
        "%ADD10C,0.45*%\n%ADD11C,1.85*%",
        [
          "D10*",
          trace([
            [49, 10],
            [41, 10],
            [35, 4],
            [11, 4],
            [7, 8],
            [7, 31],
            [10, 34],
            [46, 34],
            [49, 31],
            [49, 27.78],
          ]),
          "D11*",
          flash(pins),
        ].join("\n")
      )
    ),
    file(
      "Sensor-F_Mask.gbr",
      gerber(
        "Soldermask,Top",
        "%ADD11R,1.12X1.88*%\n%ADD12C,2.1*%\n%ADD13C,4.45*%",
        [
          "D11*",
          flash([...pads, ...morePads]),
          "D12*",
          flash(pins),
          "D13*",
          flash(holes),
        ].join("\n")
      )
    ),
    file(
      "Sensor-F_Silkscreen.gbr",
      gerber(
        "Legend,Top",
        "%ADD10C,0.23*%",
        [
          "D10*",
          trace([
            [20, 13],
            [38, 13],
            [38, 25],
            [20, 25],
            [20, 13],
          ]),
          trace([
            [46.8, 8.5],
            [51.2, 8.5],
            [51.2, 29.2],
            [46.8, 29.2],
            [46.8, 8.5],
          ]),
          trace([
            [11, 26],
            [13, 29],
            [15, 26],
            [11, 26],
          ]),
          trace([
            [12, 23],
            [12, 15],
            [16, 15],
            [16, 23],
            [12, 23],
          ]),
        ].join("\n")
      )
    ),
    file(
      "Sensor-PTH.drl",
      [
        "M48",
        ";FORMAT={-:-/ absolute / metric / decimal}",
        "METRIC",
        "T01C3.200",
        "T02C1.000",
        "%",
        "G90",
        "G05",
        "T01",
        ...holes.map(([x, y]) => `X${x!.toFixed(3)}Y${y!.toFixed(3)}`),
        "T02",
        ...pins.map(([x, y]) => `X${x!.toFixed(3)}Y${y!.toFixed(3)}`),
        "M30",
      ].join("\n")
    ),
  ]
}
