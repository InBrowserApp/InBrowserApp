const example = `<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="62mm" viewBox="0 0 100 62">
  <g fill="none" stroke="black">
    <path d="M 92,31 V 17 L 81,6 H 19 L 8,17 V 45 L 19,56 H 81 L 92,45 V 35"/>
    <line x1="19" y1="56" x2="81" y2="56"/>
    <circle cx="22" cy="22" r="4"/>
    <circle cx="22" cy="40" r="4"/>
    <rect x="42" y="22" width="32" height="18" rx="4"/>
  </g>
</svg>`

export const exampleFile = () =>
  new File([example], "bracket.svg", { type: "image/svg+xml" })
