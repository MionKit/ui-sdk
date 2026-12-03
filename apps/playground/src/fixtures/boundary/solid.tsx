import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/solid/select"
import { createSignal, For } from "solid-js"
import { render } from "@solidjs/web"
import { boundaryFixture } from "tests/fixtures/boundary.ts"
import "./styles.css"

function Cell(props: { name: string }) {
  const [cell, setCell] = createSignal<HTMLElement>()
  return (
    <div ref={setCell} class="cell" data-cell={props.name}>
      <div class="grow" />
      <Select defaultValue="One" defaultOpen modal={false}>
        <SelectTrigger aria-label={`Select ${props.name}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent boundary={cell()} alignItemWithTrigger={false}>
          <For each={boundaryFixture.items}>
            {(item) => <SelectItem value={item}>{item}</SelectItem>}
          </For>
        </SelectContent>
      </Select>
    </div>
  )
}

function Fixture() {
  return (
    <>
      <button type="button">Before</button>
      <div class="cells">
        <For each={boundaryFixture.cells}>{(name) => <Cell name={name} />}</For>
      </div>
      <div class="tail" />
    </>
  )
}

function mount(root: HTMLElement) {
  render(() => <Fixture />, root)
}

export { Fixture, mount }
