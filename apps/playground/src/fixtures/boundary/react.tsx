import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import * as React from "react"
import { createRoot } from "react-dom/client"
import { boundaryFixture } from "tests/fixtures/boundary.ts"
import "./styles.css"

function Cell({ name }: { name: string }) {
  const [cell, setCell] = React.useState<HTMLElement | null>(null)
  return (
    <div ref={setCell} className="cell" data-cell={name}>
      <div className="grow" />
      <Select defaultValue="One" defaultOpen modal={false}>
        <SelectTrigger aria-label={`Select ${name}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent boundary={cell} alignItemWithTrigger={false}>
          {boundaryFixture.items.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Fixture() {
  return (
    <>
      <button type="button">Before</button>
      <div className="cells">
        {boundaryFixture.cells.map((name) => (
          <Cell key={name} name={name} />
        ))}
      </div>
      <div className="tail" />
    </>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(
    <React.StrictMode>
      <Fixture />
    </React.StrictMode>
  )
}

export { Fixture, mount }
