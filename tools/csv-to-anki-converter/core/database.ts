import type { SqlJsStatic } from "sql.js"

// Anki's v11 collection schema is the portable, uncompressed SQLite format.
const schema = `
CREATE TABLE col (id integer primary key,crt integer,mod integer,scm integer,ver integer,dty integer,usn integer,ls integer,conf text,models text,decks text,dconf text,tags text);
CREATE TABLE notes (id integer primary key,guid text,mid integer,mod integer,usn integer,tags text,flds text,sfld integer,csum integer,flags integer,data text);
CREATE TABLE cards (id integer primary key,nid integer,did integer,ord integer,mod integer,usn integer,type integer,queue integer,due integer,ivl integer,factor integer,reps integer,lapses integer,left integer,odue integer,odid integer,flags integer,data text);
CREATE TABLE revlog (id integer primary key,cid integer,usn integer,ease integer,ivl integer,lastIvl integer,factor integer,time integer,type integer);
CREATE TABLE graves (usn integer,oid integer,type integer);
`
const modelId = 1784501200312
function html(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("[", "&#91;")
    .replaceAll("\\", "&#92;")
    .replace(/\r\n?|\n/g, "<br>")
}
export function database(
  SQL: SqlJsStatic,
  name: string,
  cards: readonly string[][]
) {
  const db = new SQL.Database()
  const id = Date.now()
  const mod = Math.floor(id / 1000)
  const deck = {
    id,
    name,
    mod,
    usn: -1,
    dyn: 0,
    conf: 1,
    desc: "",
    collapsed: false,
    extendNew: 0,
    extendRev: 0,
    lrnToday: [0, 0],
    newToday: [0, 0],
    revToday: [0, 0],
    timeToday: [0, 0],
  }
  const model = {
    id: modelId,
    name: "InBrowser.App Basic",
    type: 0,
    mod,
    usn: -1,
    sortf: 0,
    did: id,
    flds: ["Front", "Back"].map((name, ord) => ({
      name,
      ord,
      font: "Arial",
      size: 20,
      sticky: false,
      rtl: false,
    })),
    tmpls: [
      {
        name: "Card 1",
        ord: 0,
        qfmt: '<div dir="auto">{{Front}}</div>',
        afmt: '{{FrontSide}}<hr id="answer"><div dir="auto">{{Back}}</div>',
      },
    ],
    req: [[0, "all", [0]]],
    css: ".card { font: 22px sans-serif; text-align: center; overflow-wrap: anywhere; white-space: pre-wrap; }",
  }
  try {
    db.run(schema)
    db.run("insert into col values(1,?,?,?,11,0,0,0,'{}',?,?,'{}','{}')", [
      mod,
      id,
      id,
      JSON.stringify({ [modelId]: model }),
      JSON.stringify({ [id]: deck }),
    ])
    const note = db.prepare(
      "insert into notes values(?,?,?,?,-1,'',?,?,0,0,'')"
    )
    const card = db.prepare(
      "insert into cards values(?,?,?,0,?,-1,0,0,?,0,0,0,0,0,0,0,0,'')"
    )
    db.run("begin")
    cards.forEach((row, i) => {
      const key = id + i
      note.run([
        key,
        crypto.randomUUID(),
        modelId,
        mod,
        row.map(html).join("\x1f"),
        row[0]!,
      ])
      card.run([key, key, id, mod, i + 1])
    })
    note.free()
    card.free()
    db.run("commit")
    return db.export()
  } finally {
    db.close()
  }
}
