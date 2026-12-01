export const example = new File(
  [
    `<svg xmlns="http://www.w3.org/2000/svg" width="120mm" height="78mm" viewBox="0 0 120 78">
  <path d="M 19 7 H 96 Q 109 7 109 20 V 58 Q 109 71 96 71 H 19 Q 11 71 11 63 V 15 Q 11 7 19 7 Z"/>
  <g transform="translate(26 22)">
    <circle r="5" />
    <circle cy="34" r="5" />
  </g>
  <g transform="translate(94 22)">
    <circle r="5" />
    <circle cy="34" r="5" />
  </g>
  <rect x="48" y="31" width="24" height="16" rx="4" />
</svg>`,
  ],
  "mounting-plate.svg",
  { type: "image/svg+xml" }
)
