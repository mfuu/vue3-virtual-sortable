# Props

## `v-model`

| **Type** | **Default** | **Required** |
| -------- | ----------- | ------------ |
| `Array`  | `[]`        | `true`       |

The data that needs to be rendered.

## `dataKey`

| **Type**              | **Default** | **Required** |
| --------------------- | ----------- | ------------ |
| `String` / `Function` | `undefined` | `true`       |

The unique identifier of each piece of data. A string path supports nested keys, for example `a.b.c`.

```js
// String
dataKey: 'id'

// Function
dataKey: (item) => item.id
```

## `draggable`

| **Type** | **Default**     |
| -------- | --------------- |
| `String` | `[role="item"]` |

Specifies which items inside the element should be draggable.

## `keeps`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `30`        |

The number of items rendered by the virtual scroll.

## `size`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `undefined` |

The estimated height of each piece of data. If omitted, the size is measured automatically.

## `buffer`

| **Type** | **Default**             |
| -------- | ----------------------- |
| `Number` | `Math.round(keeps / 3)` |

Buffer size to detect range change.

> If a rendering anomaly occurs, for example: [this issue](https://github.com/mfuu/vue3-virtual-sortable/issues/29), you can reduce the value or set it to 0.

## `handle`

| **Type**            | **Default** |
| ------------------- | ----------- |
| `String / Function` | `undefined` |

Drag handle selector or predicate within list items.

## `group`

| **Type**        | **Default** |
| --------------- | ----------- |
| `Object/String` | `undefined` |

Drag between groups with the same group name.

```js
string: 'name'
object: {
  name: 'group',
  put: true | false,
  pull: true | false | 'clone',
  revertDrag: true | false
}
```

## `scroller`

| **Type**                  | **Default** |
| ------------------------- | ----------- |
| `Document \| HTMLElement` | `undefined` |

The scroll element of the virtual list. By default the component root element is used. Pass `document` to use the window scroll container.

## `direction`

| **Type**                 | **Default** |
| ------------------------ | ----------- |
| `vertical \| horizontal` | `vertical`  |

Virtual list scroll direction

## `tableMode`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Display with table, tbody and tr element.

## `keepOffset`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

When scrolling up to load earlier data, keep the current visual position stable after the new items are prepended.

## `lockAxis`

| **Type** | **Default** |
| -------- | ----------- |
| `x \| y` | `-`         |

Axis on which dragging will be locked.

## `debounceTime`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `undefined` |

Scroll debounce time.

## `throttleTime`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `undefined` |

Scroll throttle time.

## `sortable`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Whether the current list can be sorted by dragging.

## `disabled`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Disables the sortable if set to true.

## `animation`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `150`       |

Animation speed moving items when sorting.

## `autoScroll`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Automatic scrolling when moving to the edge of the container.

## `scrollSpeed`

| **Type** | **Default**        |
| -------- | ------------------ |
| `Object` | `{ x: 10, y: 10 }` |

Vertical&Horizontal scrolling speed (px).

## `scrollThreshold`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `55`        |

Threshold to trigger autoscroll.

## `delay`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `undefined` |

Time in milliseconds to define when the sorting should start.

## `delayOnTouchOnly`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Only delay on press if user is using touch.

## `appendToBody`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Appends the ghost element into the document's body.

## `dropOnAnimationEnd`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Whether to trigger the drop event when the animation ends.

## `rootTag`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `div`       |

Label type for root element.

## `wrapTag`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `div`       |

Label type for list wrap element.

## `wrapClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the list wrap element.

## `wrapStyle`

| **Type** | **Default** |
| -------- | ----------- |
| `Object` | `{}`        |

The style of the list wrap element.

## `ghostClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the mask element when dragging.

## `ghostStyle`

| **Type** | **Default** |
| -------- | ----------- |
| `Object` | `{}`        |

The style of the mask element when dragging.

## `chosenClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the chosen item.

## `placeholderClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the drop placeholder.
