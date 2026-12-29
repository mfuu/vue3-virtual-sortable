# Getting Started

## Install

::: code-group

```sh [npm]
$ npm i vue-virtual-sortable@next
```

```sh [yarn]
$ yarn add vue-virtual-sortable@next
```

```sh [pnpm]
$ pnpm add vue-virtual-sortable@next
```

::::

## Simple Usage

The list needs a fixed height, or you can pass an external scroll element with the `scroller` prop.

```vue
<template>
  <VirtualList
    v-model="list"
    data-key="id"
    class="virtual-list"
  >
    <template #item="{ item, index, key }">
      <div>
        #{{ index }} - {{ item.text }}
      </div>
    </template>
  </VirtualList>
</template>

<script setup>
import { ref } from 'vue';
import VirtualList from 'vue-virtual-sortable';

const list = ref([
  { id: 'a', text: 'a' },
  { id: 'b', text: 'b' },
]);
</script>

<style scoped>
.virtual-list {
  height: 500px;
}
</style>
```

## TypeScript

The component is generic. `modelValue` determines the item type, and the type flows into `dataKey`, slots, and drag/drop events.

```vue
<template>
  <VirtualList
    v-model="list"
    :data-key="getId"
    class="virtual-list"
    @drop="onDrop"
  >
    <template #item="{ item }">
      <div>{{ item.text }}</div>
    </template>
  </VirtualList>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import VirtualList, { type DropEvent } from 'vue-virtual-sortable';

interface Row {
  id: number;
  text: string;
}

const list = ref<Row[]>([
  { id: 1, text: 'a' },
  { id: 2, text: 'b' },
]);

const getId = (item: Row) => item.id;

const onDrop = (event: DropEvent<Row>) => {
  console.log(event.item, event.list);
};
</script>

<style scoped>
.virtual-list {
  height: 500px;
}
</style>
```

::: tip
`dataKey` also supports nested paths, for example `data-key="user.id"`.
:::
