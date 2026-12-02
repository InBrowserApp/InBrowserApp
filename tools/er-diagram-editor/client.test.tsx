import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Editor from "./client"
import m from "./messages/en.json"
import { EXAMPLE_PROJECT, readProject } from "./model"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const click = (name: string, role = "button") => {
  const target = screen.getByRole(role, { name })
  if (role === "tab") fireEvent.mouseDown(target, { button: 0 })
  else fireEvent.click(target)
}

const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label, { exact: true }), {
    target: { value },
  })

test("builds a schema from scratch, attaches a foreign key and restores removed columns and their links", async () => {
  render(<Editor messages={m} />)
  click(m.newDiagram)
  expect(screen.getAllByText(m.emptyDiagram)).toHaveLength(2)
  click(m.relationships, "tab")
  expect(screen.getByText(m.noColumns)).toBeTruthy()
  click(m.addTable)
  change(m.tableName, "products")
  click(m.addTable)
  change(m.tableName, "orders")
  click(m.addColumn)
  const column = screen.getAllByLabelText(m.columnName)[1]!
  fireEvent.change(column, { target: { value: "product_id" } })
  fireEvent.change(screen.getAllByLabelText(m.dataType)[1]!, {
    target: { value: "integer" },
  })
  fireEvent.click(screen.getAllByRole("checkbox", { name: m.primaryKey })[1]!)
  click(m.saveProject)
  const exported = readProject(
    await vi.mocked(downloadBlob).mock.lastCall![0].text()
  )
  const from = exported.tables[1]!.columns[1]!.id
  const to = exported.tables[0]!.columns[0]!.id

  click(m.relationships, "tab")
  change(m.from, from)
  change(m.to, to)
  change(m.cardinality, "oneToOne")
  click(m.addRelationship)
  expect(screen.getByText("orders.product_id → products.id")).toBeTruthy()
  change(m.to, to)
  expect(screen.getByText(m.duplicateRelationship)).toBeTruthy()

  click(m.tables, "tab")
  expect(screen.getByText(m.foreignKey)).toBeTruthy()
  fireEvent.click(screen.getAllByRole("button", { name: m.removeColumn })[1]!)
  click(m.relationships, "tab")
  expect(screen.queryByText("orders.product_id → products.id")).toBeNull()
  click(m.undoReplace)
  click(m.relationships, "tab")
  expect(screen.getByText("orders.product_id → products.id")).toBeTruthy()
  click(m.removeRelationship)
  expect(screen.queryByText("orders.product_id → products.id")).toBeNull()
  click(m.undoReplace)
  click(m.relationships, "tab")
  expect(screen.getByText("orders.product_id → products.id")).toBeTruthy()
  click(m.tables, "tab")
  click(m.removeTable)
  expect(screen.queryByRole("button", { name: "products" })).toBeNull()
})

test("keeps the project on file errors and exports a portable SVG after reopening a saved diagram", async () => {
  const { container } = render(<Editor messages={m} />)
  const fileInput = container.querySelector("input[type=file]")!
  const load = (contents: string) =>
    fireEvent.change(fileInput, {
      target: {
        files: [
          new File([contents], "schema.json", { type: "application/json" }),
        ],
      },
    })
  click(m.openProject)
  load('{"version":99}')
  expect((await screen.findByRole("alert")).textContent).toBe(m.badProject)
  expect(screen.getByRole("button", { name: "orders" })).toBeTruthy()
  click(m.newDiagram)
  load(JSON.stringify(EXAMPLE_PROJECT))
  await screen.findByRole("button", { name: "orders" })
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.zoomIn)
  click(m.zoomOut)
  click(m.fit)
  click(m.exportSvg)
  const [blob, filename] = vi.mocked(downloadBlob).mock.lastCall!
  expect(filename).toBe("er-diagram.svg")
  const xml = await blob.text()
  expect(xml).toContain('stroke="#45658f"')
  expect(xml).not.toContain("var(--erd")
  expect(xml).toContain("order_items")
})

test("selects and positions a table with the keyboard and resets positions with auto layout", async () => {
  render(<Editor messages={m} />)
  const table = screen.getByRole("button", { name: "orders" })
  fireEvent.keyDown(table, { key: "Enter" })
  expect(screen.getByLabelText(m.tableName)).toHaveProperty("value", "orders")
  fireEvent.keyDown(table, { key: "ArrowDown" })
  expect(table.getAttribute("transform")).toBe("translate(366 50)")
  click(m.autoLayout)
  expect(table.getAttribute("transform")).toBe("translate(366 34)")
  change(m.table, "customers")
  await waitFor(() =>
    expect(screen.getByLabelText(m.tableName)).toHaveProperty(
      "value",
      "customers"
    )
  )
  click(m.example)
  expect(screen.getByRole("button", { name: "order_items" })).toBeTruthy()
})

test("drags a header with pointer capture and keeps wide names out of the type column", () => {
  render(<Editor messages={m} />)
  const table = screen.getByRole("button", { name: "customers" })
  const handle = table.querySelector("path")!
  const initialPosition = table.getAttribute("transform")
  const capture = vi.fn()
  Object.defineProperty(handle, "setPointerCapture", { value: capture })
  fireEvent.pointerDown(handle, { pointerId: 1, button: 2 })
  expect(capture).not.toHaveBeenCalled()
  fireEvent.pointerDown(handle, {
    pointerId: 1,
    button: 0,
    clientX: 40,
    clientY: 50,
  })
  fireEvent.pointerMove(handle, { pointerId: 2, clientX: 80, clientY: 60 })
  expect(table.getAttribute("transform")).toBe(initialPosition)
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 80, clientY: 60 })
  expect(table.getAttribute("transform")).toBe("translate(76 44)")
  fireEvent.lostPointerCapture(handle, { pointerId: 1 })
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 85, clientY: 65 })
  expect(table.getAttribute("transform")).toBe("translate(76 44)")
  const longName = "用户订阅付款请求创建时间"
  fireEvent.change(screen.getAllByLabelText(m.columnName)[0]!, {
    target: { value: longName },
  })
  expect(screen.getByText("用户订阅付款…")).toBeTruthy()
  expect(table.textContent).toContain(longName)
})
