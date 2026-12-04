"use client"

import * as React from "react"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover"

function Example() {
  const [frame, setFrame] = React.useState<HTMLElement | null>(null)

  return (
    <div ref={setFrame} data-slot="popover-frame">
      <Popover>
        <PopoverTrigger>Status</PopoverTrigger>
        <PopoverContent align="start" boundary={frame}>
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
