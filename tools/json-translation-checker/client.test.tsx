import { cleanup,fireEvent,render,screen } from "@testing-library/react"
import { afterEach,expect,test } from "vitest"
import Tool from "./client"
import {compare,limit,parse} from "./core/check"
import m from "./messages/en.json"

afterEach(cleanup)

test("checks structure and simple tokens without treating translated text as a change",()=>{
  const source=JSON.parse('{"menu.save":"Save","menu":{"save":"Save"},"__proto__":"x","arr":["Hi","{0}",null],"ok":"{{ name }} {count}","dup":"{a}{a}"}')
  const target=JSON.parse('{"menu.save":"Enregistrer","menu":{},"constructor":"y","arr":["  ","{{0}}",{}],"ok":"{count} {{name}}","dup":"{a}"}')
  expect(compare(source,target)).toEqual([
    {category:"missing",path:'$["menu"]["save"]'},
    {category:"missing",path:'$["__proto__"]'},
    {category:"empty",path:'$["arr"][0]'},
    {category:"tokens",path:'$["arr"][1]',detail:"{0} → {{0}}"},
    {category:"type",path:'$["arr"][2]',detail:"null → object"},
    {category:"tokens",path:'$["dup"]',detail:"{a} {a} → {a}"},
    {category:"extra",path:'$["constructor"]'},
  ])
  expect(compare({'a"b':{},list:[1],empty:null,num:1},{list:{},empty:null,num:2})).toEqual([
    {category:"missing",path:'$["a\\"b"]'},
    {category:"type",path:'$["list"]',detail:"array → object"}
  ])
  expect(compare({a:"x",b:"{n}"},{a:"{name}",b:"nombre"})?.map(r=>r.detail)).toEqual(["∅ → {name}","{n} → ∅"])
})

test("rejects collisions, malformed objects and oversized inputs or expanded paths",()=>{
  expect(parse('{"a":1,"\\u0061":2}').error).toBe("duplicate")
  for(const text of ["[]","{","{\"x\":1,}","{/* comment */}"]) expect(parse(text).error).toBe("invalid")
  expect(parse('{"a":['+"[".repeat(64)).error).toBe("large")
  expect(parse("0".repeat(limit+1)).error).toBe("large")
  expect(parse("é".repeat(limit)).error).toBe("large")
  expect(parse('{"a":[]}').data).toEqual({a:[]})
  const name="x".repeat(3000)
  const longPaths = { [name]: Array(800).fill("hi") }
  expect(compare(longPaths, longPaths)).toEqual([])
  expect(compare(longPaths, { [name]: [] })).toBeUndefined()
})

test("filters the example, recovers from invalid input and clears both panels",()=>{
  render(<Tool messages={m}/>)
  fireEvent.click(screen.getByRole("button",{name:m.example}))
  fireEvent.click(screen.getByRole("button",{name:m.missing+" · 1"}))
  expect(screen.getByText('$["menu"]["save"]')).toBeTruthy()
  expect(screen.queryByText('$["greeting"]')).toBeNull()
  const target=screen.getByLabelText(m.target)
  fireEvent.change(target,{target:{value:"{"}})
  expect(screen.getByText(m.invalid)).toBeTruthy()
  fireEvent.change(target,{target:{value:(screen.getByLabelText(m.source) as HTMLTextAreaElement).value}})
  expect(screen.getByText(m.clean)).toBeTruthy()
  fireEvent.click(screen.getByRole("button",{name:m.clear}))
  expect(target).toHaveProperty("value","")
})
