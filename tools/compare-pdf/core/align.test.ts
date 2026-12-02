import { expect, test } from "vitest"
import { alignPages, words } from "./align"

const page = (key: string, text = "", blank = false, ink: number[] = []) => ({
  key,
  terms: words(text),
  ink: Uint8Array.from(ink),
  blank,
})

test("matches identical page fingerprints and handles a document without a shared anchor", () => {
  expect(
    alignPages([page("one"), page("two")], [page("one"), page("two")])
  ).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: 2, revised: 2, status: "same" },
  ])
  expect(alignPages([page("one")], [page("edited")])).toEqual([
    { original: 1, revised: 1, status: "changed" },
  ])
})

test("retains both visual anchors when a revised section adds and removes pages", () => {
  const unchanged = page("cover")
  const appendix = page("contacts")
  const original = [
    unchanged,
    page("budget1", "approved equipment budget total 1200"),
    page("removed", "legacy vendor list"),
    appendix,
  ]
  const revised = [
    unchanged,
    page("inserted", "calendar procurement milestones"),
    page("budget2", "approved equipment budget total 1500"),
    appendix,
  ]
  expect(alignPages(original, revised)).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: undefined, revised: 2, status: "added" },
    { original: 2, revised: 3, status: "changed" },
    { original: 3, revised: undefined, status: "removed" },
    { original: 4, revised: 4, status: "same" },
  ])
  expect(alignPages(revised, original).map(({ status }) => status)).toEqual([
    "same",
    "removed",
    "changed",
    "added",
    "same",
  ])
})

test("keeps similar leading pairs together without searching later pages", () => {
  const oldPages = [
    page("a1", "fiscal year approved department revenue wages"),
    page("b1", "audit dates"),
  ]
  const newPages = [
    page("a2", "fiscal year approved department revenue adjustment"),
    page("b2", "audit dates extension"),
    page("extra"),
  ]
  expect(alignPages(oldPages, newPages).map(({ status }) => status)).toEqual([
    "changed",
    "changed",
    "added",
  ])
})

test("matches words across case and writes CJK characters as independent terms", () => {
  expect([...words("April APRIL 売上 12")]).toEqual(["april", "売", "上", "12"])
  expect(words("").size).toBe(0)
})

test("matches nearby edited content when a blank spacer moves across it", () => {
  const spacer = page("spacer", "", true)
  const oldPages = [
    page("cover"),
    page("budget1", "annual budget review equipment maintenance"),
    spacer,
    page("vendors1", "approved vendors active renewals"),
    page("appendix"),
    spacer,
  ]
  const newPages = [
    page("cover"),
    spacer,
    page("budget2", "annual budget review equipment purchases"),
    page("vendors2", "approved vendors upcoming renewals"),
    page("appendix"),
    spacer,
  ]
  expect(alignPages(oldPages, newPages)).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: undefined, revised: 2, status: "added" },
    { original: 2, revised: 3, status: "changed" },
    { original: 3, revised: undefined, status: "removed" },
    { original: 4, revised: 4, status: "changed" },
    { original: 5, revised: 5, status: "same" },
    { original: 6, revised: 6, status: "same" },
  ])
})

test("aligns shifted revisions across repeated headers, footers and page numbers", () => {
  const template = (number: number, content: string) =>
    `Operations report for the regional warehouse including staffing hours service costs and processing milestones. All approvals require a manager and a department supervisor to review the requests by Tuesday. ${content} Page ${number}`
  const oldPages = [
    page("a", template(1, "Inbound handling for refrigerated packages")),
    page("b", template(2, "Outdoor safety cones and vehicle procedure")),
    page("c", template(3, "List of vendors including local shipping")),
  ]
  const newPages = [
    page("new", template(1, "Appendix listing elevators and renewed leases")),
    page("a2", template(2, "Inbound handling for chilled packages")),
    page("b2", template(3, "Outdoor safety cones and vehicle procedure")),
    page("c2", template(4, "List of vendors including local shipping")),
  ]
  expect(alignPages(oldPages, newPages)).toEqual([
    { original: undefined, revised: 1, status: "added" },
    { original: 1, revised: 2, status: "changed" },
    { original: 2, revised: 3, status: "changed" },
    { original: 3, revised: 4, status: "changed" },
  ])
})

test("recognizes shifted diagram pages even when the original graphics also change", () => {
  const graphic = (key: string, ink: number[]) => page(key, "", false, ink)
  const oldPages = [
    graphic("a", [170, 0, 0, 0, 0]),
    graphic("b", [0, 170, 0, 0, 0]),
    graphic("c", [0, 0, 170, 0, 0]),
  ]
  const newPages = [
    graphic("inserted", [0, 0, 0, 170, 0]),
    graphic("a2", [170, 0, 0, 0, 20]),
    graphic("b2", [0, 170, 0, 0, 20]),
    graphic("c2", [0, 0, 170, 0, 20]),
  ]
  expect(alignPages(oldPages, newPages)).toEqual([
    { original: undefined, revised: 1, status: "added" },
    { original: 1, revised: 2, status: "changed" },
    { original: 2, revised: 3, status: "changed" },
    { original: 3, revised: 4, status: "changed" },
  ])
})

test("retains an edited page next to an identical copy at the original position", () => {
  const cover = page("cover")
  const scanned = page("scan", "", false, [220, 0, 0])
  const edit = page("edit", "", false, [0, 210, 0])
  const end = page("end")
  const original = [cover, scanned, scanned, end]
  expect(alignPages(original, [cover, edit, scanned, end])).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: 2, revised: 2, status: "changed" },
    { original: 3, revised: 3, status: "same" },
    { original: 4, revised: 4, status: "same" },
  ])
  expect(alignPages(original, [cover, scanned, edit, scanned, end])).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: 2, revised: 2, status: "same" },
    { original: undefined, revised: 3, status: "added" },
    { original: 3, revised: 4, status: "same" },
    { original: 4, revised: 5, status: "same" },
  ])
  expect(alignPages([cover, scanned, edit, scanned, end], original)).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: 2, revised: 2, status: "same" },
    { original: 3, revised: undefined, status: "removed" },
    { original: 4, revised: 3, status: "same" },
    { original: 5, revised: 4, status: "same" },
  ])
  const addedForm = page("payment", "", false, [188, 0, 2])
  const editedScan = page("edited scan", "", false, [217, 0, 4])
  expect(
    alignPages(original, [cover, addedForm, editedScan, scanned, end])
  ).toEqual([
    { original: 1, revised: 1, status: "same" },
    { original: undefined, revised: 2, status: "added" },
    { original: 2, revised: 3, status: "changed" },
    { original: 3, revised: 4, status: "same" },
    { original: 4, revised: 5, status: "same" },
  ])
})
