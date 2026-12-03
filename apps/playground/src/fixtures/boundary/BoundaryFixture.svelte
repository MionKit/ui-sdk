<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@ui-sdk/svelte"
  import { boundaryFixture } from "tests/fixtures/boundary.ts"

  let cells = $state<HTMLElement[]>([])
</script>

<button type="button">Before</button>
<div class="cells">
  {#each boundaryFixture.cells as name, index (name)}
    <div bind:this={cells[index]} class="cell" data-cell={name}>
      <div class="grow"></div>
      <Select defaultValue="One" defaultOpen modal={false}>
        <SelectTrigger aria-label={`Select ${name}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent boundary={cells[index]} alignItemWithTrigger={false}>
          {#each boundaryFixture.items as item (item)}
            <SelectItem value={item}>{item}</SelectItem>
          {/each}
        </SelectContent>
      </Select>
    </div>
  {/each}
</div>
<div class="tail"></div>
