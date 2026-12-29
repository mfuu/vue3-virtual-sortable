# Emits

## `update:modelValue`

Emitted when the list data changes after drag and drop. This is the event used by `v-model`.

## `top`

Emitted when the list scrolls to the top.

## `bottom`

Emitted when the list scrolls to the bottom.

## `scroll`

Emitted when the list scrolls.

```ts
const {
  top,
  bottom,
  offset,
  direction,
} = scrollEvent;
```

- `top`: whether the scroll position reached the top
- `bottom`: whether the scroll position reached the bottom
- `offset`: current scroll offset
- `direction`: `FRONT`, `BEHIND`, or `STATIONARY`

## `drag`

Emitted when dragging starts.

```ts
const {
  item,
  key,
  index,
  event,
} = dragEvent;
```

## `drop`

Emitted when dragging completes.

```ts
const {
  key,
  item,
  list,
  event,
  changed,
  oldList,
  oldIndex,
  newIndex,
} = dropEvent;
```

## `rangeChange`

Emitted when the list rendering range changes.

```ts
const {
  start,
  end,
  front,
  behind,
} = range;
```
