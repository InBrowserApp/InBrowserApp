export const example = {
  hole: "BH-01",
  layers: [
    "top,bottom,description",
    "0,0.5,Dark brown organic topsoil",
    '0.5,3.2,"Silty clay, firm and mottled"',
    "3.2,6.8,Fine sand with occasional gravel",
    "6.8,10.5,Weathered sandstone",
  ].join("\n"),
  samples: ["depth,label", "1.2,S-01", "4.5,S-02", "7.6,Core-01"].join("\n"),
}
