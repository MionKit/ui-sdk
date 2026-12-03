import type { Page } from "@playwright/test"
import { expect, test } from "../fixtures"

// Popups bounded to separate elements: each listens and collides in its own.

const frames = (page: Page, count: number) =>
  page.evaluate(
    (count) =>
      new Promise<void>((done) => {
        const step = (left: number) =>
          left ? requestAnimationFrame(() => step(left - 1)) : done()
        step(count)
      }),
    count
  )

// The frames in which each cell's elements were measured. A slow check
// measures in at most one, a woken popup in several in a row.
const countMeasuredFrames = (page: Page) =>
  page.evaluate(() => {
    const measured: Record<string, Set<number>> = { A: new Set(), B: new Set() }
    let frame = 0
    const tick = () => {
      frame++
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    const measure = Element.prototype.getBoundingClientRect
    Element.prototype.getBoundingClientRect = function () {
      const cell = this.closest<HTMLElement>("[data-cell]")?.dataset.cell
      if (cell) {
        measured[cell]?.add(frame)
      }
      return measure.call(this)
    }
    Object.assign(window, {
      measured: () => ({ A: measured.A.size, B: measured.B.size }),
      clearMeasured: () => (measured.A.clear(), measured.B.clear()),
    })
  })

const measured = (page: Page) =>
  page.evaluate(() =>
    (window as unknown as { measured: () => Record<string, number> }).measured()
  )

test("a change in one boundary never wakes the popup in another", async ({
  page,
  open,
}) => {
  await open("boundary")
  await expect(page.getByRole("listbox")).toHaveCount(2)
  await countMeasuredFrames(page)
  await frames(page, 6)
  await page.evaluate(() =>
    (window as unknown as { clearMeasured: () => void }).clearMeasured()
  )
  await page.evaluate(() =>
    document.querySelector(".grow")?.classList.add("grown")
  )
  await frames(page, 6)
  const { A, B } = await measured(page)
  expect(A).toBeGreaterThanOrEqual(3)
  expect(B).toBeLessThanOrEqual(1)
})

test("a page scroll keeps a bounded popup on its trigger", async ({
  page,
  open,
}) => {
  await open("boundary")
  const trigger = page.getByRole("combobox", { name: "Select A" })
  const list = page.locator('[data-cell="A"] [role="listbox"]')
  await expect(list).toBeVisible()
  const measure = async () => {
    const [a, b] = await Promise.all([
      trigger.boundingBox(),
      list.boundingBox(),
    ])
    return { gap: a!.y - b!.y, top: a!.y }
  }
  const before = await measure()
  await page.evaluate(() => window.scrollBy(0, 100))
  await frames(page, 3)
  const after = await measure()
  expect(after.top).toBe(before.top - 100)
  expect(after.gap).toBe(before.gap)
})

test("a bounded popup flips to stay inside its boundary", async ({
  page,
  open,
}) => {
  await open("boundary")
  const list = page.locator('[data-cell="A"] [role="listbox"]')
  await expect(list).toHaveAttribute("data-side", "top")
  const [cell, box] = await Promise.all([
    page.locator('[data-cell="A"]').boundingBox(),
    list.boundingBox(),
  ])
  expect(box!.y).toBeGreaterThanOrEqual(cell!.y)
  expect(box!.y + box!.height).toBeLessThanOrEqual(cell!.y + cell!.height)
})
