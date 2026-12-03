export function exampleFiles() {
  return {
    BOM: new File(
      [
        'Comment,Designator,Footprint\n10k,"R1, R2, R3",0603\n0.1uF,C1,0603\nSensor,U1,QFN-16\n',
      ],
      "sensor-bom.csv"
    ),
    CPL: new File(
      [
        "Designator,Mid X,Mid Y,Layer,Rotation\nR1,12.7mm,8.0mm,Top,0\nR2,19.7mm,8.0mm,Top,0\nR2,19.7mm,8.0mm,Top,0\nC1,14.0mm,,Top,90\nU1,17.4mm,12.0mm,Top,0\nC2,16mm,21mm,Bottom,0\n",
      ],
      "sensor-cpl.csv"
    ),
  }
}
