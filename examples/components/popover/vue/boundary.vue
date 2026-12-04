<script setup lang="ts">
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/vue/popover"
import { useTemplateRef } from "vue"

const frame = useTemplateRef<HTMLElement>("frame")
</script>

<template>
  <div ref="frame" data-slot="popover-frame">
    <Popover>
      <PopoverTrigger>Status</PopoverTrigger>
      <PopoverContent align="start" :boundary="frame">
        <PopoverTitle>Order status</PopoverTitle>
        <PopoverDescription
          >Packed and waiting for pickup. It ships tomorrow
          morning.</PopoverDescription
        >
      </PopoverContent>
    </Popover>
  </div>
</template>
