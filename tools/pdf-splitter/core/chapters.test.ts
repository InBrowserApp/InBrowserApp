import { expect, test } from "vitest"
import { bookmarkLevels, chapterFiles } from "./chapters"

const labels = { frontMatter: "Front matter", untitled: "Page {page}" }
const bookmarks = [
  { id: 0, page: null, depth: 3, title: "external" },
  { id: 1, page: 8, depth: 0, title: "Part I" },
  { id: 2, page: 9, depth: 1, title: "Section / B" },
  { id: 3, page: 3, depth: 0, title: "Part I" },
  { id: 4, page: 3, depth: 1, title: "on same page" },
  { id: 5, page: 15, depth: 0, title: " " },
  { id: 6, page: 15, depth: 2, title: "Summary" },
]
test("orders destinations, keeps introductory pages and numbers repeated titles", () => {
  expect(bookmarkLevels(bookmarks)).toEqual([1, 2, 3])
  expect(chapterFiles(bookmarks, 1, 20, labels)).toEqual([
    { start: 1, end: 2, name: "01 - Front matter.pdf" },
    { start: 3, end: 7, name: "02 - Part I.pdf" },
    { start: 8, end: 14, name: "03 - Part I.pdf" },
    { start: 15, end: 20, name: "04 - Page 15.pdf" },
  ])
  expect(chapterFiles(bookmarks, 3, 20, labels).slice(2)).toEqual([
    { start: 8, end: 8, name: "03 - Part I.pdf" },
    { start: 9, end: 14, name: "04 - Section - B.pdf" },
    { start: 15, end: 20, name: "05 - Summary.pdf" },
  ])
})
test("skips unresolved entries and keeps Unicode filenames portable", () => {
  expect(chapterFiles(bookmarks.slice(0, 1), 1, 7, labels)).toEqual([])
  const chapters = chapterFiles(
    [{ id: 0, page: 1, depth: 0, title: "📗".repeat(160) }],
    1,
    1,
    labels
  )
  expect(chapters).toEqual([
    { start: 1, end: 1, name: "01 - " + "📗".repeat(59) + ".pdf" },
  ])
})
