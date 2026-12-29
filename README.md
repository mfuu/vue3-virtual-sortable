# vue-virtual-sortable

[![npm](https://img.shields.io/npm/v/vue-virtual-sortable/next.svg)](https://www.npmjs.com/package/vue-virtual-sortable) [![npm](https://img.shields.io/npm/dm/vue-virtual-sortable.svg)](https://www.npmjs.com/package/vue-virtual-sortable) [![vue2](https://img.shields.io/badge/vue-3.x-brightgreen.svg)](https://vuejs.org/) [![Software License](https://img.shields.io/badge/license-MIT-brightgreen.svg)](LICENSE)

A virtual scrolling list component that can be sorted by dragging, support vue3

If you use vue with 2.x, see [here](https://github.com/mfuu/vue-virtual-sortable)

### [Live demo](https://mfuu.github.io/vue3-virtual-sortable/)

## Simple usage

```bash
npm i vue-virtual-sortable@next
```

Root component:

```vue
<template>
  <VirtualList
    v-model="list"
    dataKey="id"
    handle="#handle"
    style="height: 500px;"
  >
    <template #item="{ item, index, key }">
      <div class="item">
        <i id="handle" class="handle">handle</i>
        <p>{{ item.text }}</p>
      </div>
    </template>
    <template #header>
      <div class="header">header</div>
    </template>
    <template #footer>
      <div class="footer">footer</div>
    </template>
  </VirtualList>
</template>

<script setup lang="ts">
import VirtualList from 'vue-virtual-sortable';

const list = ref([
  { id: '1', text: 'abc' },
  { id: '2', text: 'def' },
]);
// const items = computed({
//   get() {
//     return list.value;
//   },
//   set(val) {
//     list.value = val;
//     console.log(val);
//   }
// })
</script>
```

## Emits

| **Emit**      | **Description**                                |
| ------------- | ---------------------------------------------- |
| `top`         | Emitted when the list scrolls to the top.      |
| `bottom`      | Emitted when the list scrolls to the bottom.   |
| `scroll`      | Emitted when the list scrolls.                 |
| `drag`        | Emitted when dragging starts.                  |
| `drop`        | Emitted when dragging completes.               |
| `rangeChange` | Emitted when the list rendering range changes. |

## Props

### Required props

| **Prop**  | **Type**              | **Description**                             |
| --------- | --------------------- | ------------------------------------------- |
| `v-model` | `Array`               | The data that needs to be rendered          |
| `dataKey` | `String` / `Function` | The unique identifier of each piece of data |

### Optional props

| **Prop**             | **Type**                  | **Default**             | **Description**                                                           |
| -------------------- | ------------------------- | ----------------------- | ------------------------------------------------------------------------- |
| `draggable`          | `String`                  | `[role="item"]`         | Specifies which items inside the element should be draggable              |
| `size`               | `Number`                  | -                       | The estimated height of each piece of data                                |
| `keeps`              | `Number`                  | `30`                    | The number of items rendered by the virtual scroll                        |
| `buffer`             | `Number`                  | `Math.round(keeps / 3)` | Buffer size to detect range change                                        |
| `handle`             | `String \| Function`      | -                       | Drag handle selector or predicate within list items                       |
| `group`              | `String \| Object`        | -                       | Drag between groups with the same group name                              |
| `scroller`           | `Document \| HTMLElement` | -                       | The scroll element of the virtual list                                    |
| `direction`          | `vertical \| horizontal`  | `vertical`              | Virtual list scroll direction                                             |
| `tableMode`          | `Boolean`                 | `false`                 | Display with table, tbody and tr element                                  |
| `keepOffset`         | `Boolean`                 | `false`                 | Keep the current visual position stable after the new items are prepended |
| `lockAxis`           | `x \| y`                  | -                       | Axis on which dragging will be locked                                     |
| `sortable`           | `Boolean`                 | `true`                  | Whether the current list can be sorted by dragging                        |
| `disabled`           | `Boolean`                 | `false`                 | Disables the sortable if set to true                                      |
| `debounceTime`       | `Number`                  | -                       | Scroll debounce time                                                      |
| `throttleTime`       | `Number`                  | -                       | Scroll throttle time                                                      |
| `animation`          | `Number`                  | `150`                   | Drag-and-drop's animation delay                                           |
| `autoScroll`         | `Boolean`                 | `true`                  | Automatic scrolling when moving to the edge of the container              |
| `scrollSpeed`        | `Object`                  | `{ x: 10, y: 10 }`      | Vertical&Horizontal scrolling speed (px)                                  |
| `scrollThreshold`    | `Number`                  | `55`                    | Threshold to trigger autoscroll                                           |
| `delay`              | `Number`                  | -                       | Time in milliseconds to define when the sorting should start              |
| `delayOnTouchOnly`   | `Boolean`                 | `false`                 | Only delay on press if user is using touch                                |
| `appendToBody`       | `Boolean`                 | `false`                 | Appends the ghost element into the document's body                        |
| `dropOnAnimationEnd` | `Boolean`                 | `true`                  | Drop item on animation end                                                |
| `rootTag`            | `String`                  | `div`                   | Label type for root element                                               |
| `wrapTag`            | `String`                  | `div`                   | Label type for list wrap element                                          |
| `wrapStyle`          | `Object`                  | `{}`                    | The style of the list wrap element                                        |
| `wrapClass`          | `String`                  | -                       | The class name of the list wrap element                                   |
| `ghostStyle`         | `Object`                  | `{}`                    | The style of the mask element when dragging                               |
| `ghostClass`         | `String`                  | -                       | The class name of the mask element when dragging                          |
| `chosenClass`        | `String`                  | -                       | The class name of the chosen item                                         |
| `placeholderClass`   | `String`                  | -                       | The class name of the drop placeholder                                    |

## Methods

| **Method**                    | **Description**                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `getSize(key)`                | Get the size of the current item by unique key value                              |
| `getOffset()`                 | Get the current scroll offset                                                     |
| `getClientSize()`             | Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`) |
| `getScrollSize()`             | Get all scroll size (`scrollHeight` or `scrollWidth`)                             |
| `scrollToTop()`               | Scroll to the top of the list                                                     |
| `scrollToBottom()`            | Scroll to the bottom of the list                                                  |
| `scrollToKey(key, align)`     | Scroll to the specified `dataKey` position                                        |
| `scrollToIndex(index, align)` | Scroll to the specified `index` position                                          |
| `scrollToOffset(offset)`      | Scroll to the specified offset                                                    |
