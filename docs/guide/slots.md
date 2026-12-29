# Slots

## `item`

Renders each visible item.

| **Slot props** | **Type**           | **Description**                             |
| -------------- | ------------------ | ------------------------------------------- |
| `item`         | `T`                | The current item. `T` comes from `v-model`. |
| `index`        | `number`           | The index in the full list.                 |
| `key`          | `string \| number` | The unique key from `dataKey`.              |

```vue
<template>
  <VirtualList v-model="list" data-key="id">
    <template #item="{ item, index, key }">
      <div :data-key="key">
        #{{ index }} - {{ item.text }}
      </div>
    </template>
  </VirtualList>
</template>
```

## `header`

Renders before the list wrapper. In `tableMode`, use it for `<thead>`.

```vue
<template>
  <VirtualList v-model="list" data-key="id" :table-mode="true">
    <template #header>
      <thead>
        <tr>
          <th>Index</th>
          <th>Content</th>
        </tr>
      </thead>
    </template>
  </VirtualList>
</template>
```

## `footer`

Renders after the list wrapper. In `tableMode`, use it for `<tfoot>` or any table footer content.

```vue
<template>
  <VirtualList v-model="list" data-key="id">
    <template #footer>
      <div class="footer">End of the list</div>
    </template>
  </VirtualList>
</template>
```
