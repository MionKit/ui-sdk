import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/solid/popover"
import { createSignal } from "solid-js"

function Example() {
  const [frame, setFrame] = createSignal<HTMLElement | null>(null)

  return (
    <div ref={setFrame} data-slot="popover-frame">
      <Popover>
        <PopoverTrigger>Status</PopoverTrigger>
        <PopoverContent align="start" boundary={frame()}>
          <PopoverTitle>Order status</PopoverTitle>
          <PopoverDescription>
            Packed and waiting for pickup. It ships tomorrow morning.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { Example }
