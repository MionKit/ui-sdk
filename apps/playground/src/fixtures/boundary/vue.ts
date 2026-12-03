import { createApp } from "vue"
import BoundaryFixture from "./BoundaryFixture.vue"
import "./styles.css"

function mount(root: HTMLElement) {
  createApp(BoundaryFixture).mount(root)
}

export { mount }
