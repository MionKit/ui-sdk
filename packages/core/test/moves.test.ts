// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest"
import { watchMoves } from "../src/foundation/platform/moves"

const stops: (() => void)[] = []
afterEach(() => {
  stops.splice(0).forEach((stop) => stop())
  document.body.replaceChildren()
})

function frames() {
  document.body.innerHTML = `
    <div id="a"><button id="a-trigger"></button></div>
    <div id="b"><button id="b-trigger"></button></div>
    <p id="page"></p>`
  const el = (id: string) => document.getElementById(id)!
  const watch = (boundary?: Element) => {
    const wake = vi.fn()
    const popup = document.createElement("div")
    ;(boundary ?? document.body).append(popup)
    stops.push(watchMoves(wake, popup, boundary))
    return wake
  }
  return { el, watch }
}

const scroll = (target: Element) =>
  target.dispatchEvent(new Event("scroll", { bubbles: false }))
// Mutation records arrive in a microtask.
const settle = () => new Promise((done) => queueMicrotask(() => done(0)))

test("a bounded popup wakes on a scroll inside its boundary only", () => {
  const { el, watch } = frames()
  const a = watch(el("a"))
  const b = watch(el("b"))
  scroll(el("a-trigger"))
  expect(a).toHaveBeenCalledTimes(1)
  expect(b).not.toHaveBeenCalled()
  scroll(el("page"))
  expect(a).toHaveBeenCalledTimes(1)
  expect(b).not.toHaveBeenCalled()
})

test("a bounded popup wakes on input, pointer moves and changes inside its boundary only", async () => {
  const { el, watch } = frames()
  const a = watch(el("a"))
  const b = watch(el("b"))
  el("a-trigger").dispatchEvent(new Event("input", { bubbles: true }))
  el("a-trigger").dispatchEvent(new Event("pointermove", { bubbles: true }))
  expect(a).toHaveBeenCalledTimes(2)
  el("b-trigger").setAttribute("data-moved", "")
  el("page").textContent = "changed"
  await settle()
  expect(a).toHaveBeenCalledTimes(2)
  expect(b).toHaveBeenCalledTimes(1)
})

test("an unbounded popup still wakes on a move anywhere, inside a boundary too", () => {
  const { el, watch } = frames()
  const page = watch()
  watch(el("a"))
  scroll(el("a-trigger"))
  scroll(el("page"))
  expect(page).toHaveBeenCalledTimes(2)
})

test("a page of only bounded popups listens on no document event", () => {
  const { el, watch } = frames()
  const listen = vi.spyOn(document, "addEventListener")
  watch(el("a"))
  watch(el("b"))
  expect(listen).not.toHaveBeenCalled()
  listen.mockRestore()
})

test("the last popup of a boundary stops listening there", () => {
  const { el, watch } = frames()
  const abort = vi.spyOn(AbortController.prototype, "abort")
  const a = watch(el("a"))
  const again = watch(el("a"))
  stops.pop()!()
  expect(abort).not.toHaveBeenCalled()
  scroll(el("a-trigger"))
  expect(a).toHaveBeenCalledTimes(1)
  expect(again).not.toHaveBeenCalled()
  stops.pop()!()
  expect(abort).toHaveBeenCalledTimes(1)
  scroll(el("a-trigger"))
  expect(a).toHaveBeenCalledTimes(1)
  abort.mockRestore()
})
