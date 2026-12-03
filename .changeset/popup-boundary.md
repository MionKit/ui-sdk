---
"@ui-sdk/core": patch
"@ui-sdk/react": patch
"@ui-sdk/vue": patch
"@ui-sdk/svelte": patch
"@ui-sdk/solid": patch
"@ui-sdk/web": patch
---

Positioned popup content takes `boundary`, an element it stays inside: Popover, Tooltip, Hover Card, Select, Combobox, Autocomplete, Menu, Date Picker, Navigation Menu and Trigger Menu. A bounded popup renders in place instead of the top layer, flips and shifts against the element's edges, and wakes only when that element scrolls or resizes, so many open popups in separate boxes don't move each other. In web components it's a property.
