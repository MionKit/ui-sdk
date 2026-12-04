import "@ui-sdk/web/popover"

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div data-slot="popover-frame">
      <ui-popover>
        <ui-popover-trigger>
          <button>Status</button>
        </ui-popover-trigger>
        <ui-popover-content align="start" hidden>
          <ui-popover-title>Order status</ui-popover-title>
          <ui-popover-description>Packed and waiting for pickup. It ships tomorrow morning.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `
  const content = root.querySelector("ui-popover-content")!
  content.boundary = root.querySelector("[data-slot='popover-frame']")
}

export { mount }
