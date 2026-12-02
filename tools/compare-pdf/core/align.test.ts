import { expect, test } from "vitest"
import { alignPages, words } from "./align"

const page = (key: string, text = "") => ({ key, terms: words(text) })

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
