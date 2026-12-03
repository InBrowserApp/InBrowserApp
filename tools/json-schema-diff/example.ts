const base = {
  type: "object",
  properties: {
    id: { type: "integer" },
    name: { type: "string" },
    status: { enum: ["active", "paused"] },
  },
  required: ["id"],
}

export const example = {
  before: JSON.stringify(base, null, 2),
  after: JSON.stringify(
    {
      ...base,
      properties: {
        ...base.properties,
        id: { type: "string" },
        status: { enum: ["active", "paused", "archived"] },
      },
      required: ["id", "name"],
    },
    null,
    2
  ),
}
