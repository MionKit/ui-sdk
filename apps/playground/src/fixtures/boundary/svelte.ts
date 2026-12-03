import { mount as mountComponent } from "svelte"
import BoundaryFixture from "./BoundaryFixture.svelte"
import "./styles.css"

function mount(root: HTMLElement) {
  mountComponent(BoundaryFixture, { target: root })
}

export { mount }
