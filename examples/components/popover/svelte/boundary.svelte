<script lang="ts">
  import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverTitle,
    PopoverTrigger,
  } from "@ui-sdk/svelte/popover"

  let frame: HTMLDivElement | undefined = $state()
</script>

<div bind:this={frame} data-slot="popover-frame">
  <Popover>
    <PopoverTrigger>Status</PopoverTrigger>
    <PopoverContent align="start" boundary={frame}>
      <PopoverTitle>Order status</PopoverTitle>
      <PopoverDescription
        >Packed and waiting for pickup. It ships tomorrow morning.</PopoverDescription
      >
    </PopoverContent>
  </Popover>
</div>
