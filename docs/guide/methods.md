# Methods

Methods are exposed through a template ref.

```vue
<template>
  <VirtualList
    ref="virtualListRef"
    v-model="list"
    data-key="id"
  >
    <template #item="{ item }">
      <div>{{ item.text }}</div>
    </template>
  </VirtualList>

  <button @click="virtualListRef?.scrollToBottom()">Scroll to bottom</button>
</template>

<script setup>
import { ref } from 'vue';
import VirtualList from 'vue-virtual-sortable';

const virtualListRef = ref(null);
const list = ref<Row[]>([
  { id: 1, text: 'a' },
  { id: 2, text: 'b' },
]);
</script>
```

## `getSize(key)`

Get the size of the current item by unique key value.

## `getOffset()`

Get the current scroll offset.

## `getClientSize()`

Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`).

## `getScrollSize()`

Get all scroll size (`scrollHeight` or `scrollWidth`).

## `scrollToTop()`

Scroll to the top of the list.

## `scrollToBottom()`

Scroll to the bottom of the list.

## `scrollToKey(key, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `dataKey` position.

## `scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `index` position.

## `scrollToOffset(offset)`

Scroll to the specified offset.
