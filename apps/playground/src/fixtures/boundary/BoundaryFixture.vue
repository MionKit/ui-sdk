<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/vue/select"
import { boundaryFixture } from "tests/fixtures/boundary.ts"
import { ref } from "vue"

const cells = ref<Record<string, Element | null>>({})
</script>

<template>
  <button type="button">Before</button>
  <div class="cells">
    <div
      v-for="name in boundaryFixture.cells"
      :key="name"
      :ref="(el) => (cells[name] = el as Element | null)"
      class="cell"
      :data-cell="name"
    >
      <div class="grow" />
      <Select default-value="One" default-open :modal="false">
        <SelectTrigger :aria-label="`Select ${name}`">
          <SelectValue />
        </SelectTrigger>
        <SelectContent :boundary="cells[name]" :align-item-with-trigger="false">
          <SelectItem
            v-for="item in boundaryFixture.items"
            :key="item"
            :value="item"
          >
            {{ item }}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
  <div class="tail" />
</template>
