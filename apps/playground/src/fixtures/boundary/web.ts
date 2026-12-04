import { boundaryFixture } from "tests/fixtures/boundary.ts"
import "./styles.css"

const cell = (name: string) => `
  <div class="cell" data-cell="${name}">
    <div class="grow"></div>
    <ui-select default-value="One" default-open modal="false">
      <ui-select-trigger>
        <button aria-label="Select ${name}"><ui-select-value></ui-select-value></button>
      </ui-select-trigger>
      <ui-select-content align-item-with-trigger="false">
        ${boundaryFixture.items.map((item) => `<ui-select-item value="${item}">${item}</ui-select-item>`).join("")}
      </ui-select-content>
    </ui-select>
  </div>`

async function mount(root: HTMLElement) {
  root.innerHTML = `
    <button type="button">Before</button>
    <div class="cells">${boundaryFixture.cells.map(cell).join("")}</div>
    <div class="tail"></div>`
  for (const content of root.querySelectorAll("ui-select-content")) {
    content.boundary = content.closest(".cell")
  }
  await import("@ui-sdk/web/select")
}

export { mount }
