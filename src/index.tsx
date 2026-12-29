import Sortable, { type Direction } from 'sortable-dnd';
import {
  h,
  ref,
  isRef,
  watch,
  computed,
  onMounted,
  onActivated,
  onUnmounted,
  onDeactivated,
  onBeforeMount,
  defineComponent,
  type Ref,
  type PropType,
  type VNodeChild,
} from 'vue';
import {
  CoreService,
  getDataKey,
  SortableAttrs,
  VirtualAttrs,
  type CoreOptions,
  type DragEvent,
  type DropEvent,
  type Range,
  type ScrollEvent,
} from './core';
import type {
  KeyValueType,
  LockAxis,
  VirtualListComponent,
  VirtualListEmit,
  VirtualListExpose,
  VirtualListInstance,
} from './interface';
import Item from './item';

const getList = (source: Ref<any[]> | any[]) => {
  return isRef(source) ? source.value : source;
};

const VirtualList = defineComponent({
  props: {
    modelValue: {
      type: Array as PropType<any[]>,
      default: () => [],
      required: true,
    },
    dataKey: {
      type: [Function, String],
      required: true,
    },
    size: {
      type: Number,
      default: undefined,
    },
    keeps: {
      type: Number,
      default: 30,
    },
    buffer: {
      type: Number,
    },
    group: {
      type: [Object, String],
      default: undefined,
    },
    handle: {
      type: [Function, String],
      default: undefined,
    },
    lockAxis: {
      type: String as PropType<LockAxis>,
    },
    scroller: {
      type: [Document, HTMLElement],
      default: undefined,
    },
    direction: {
      type: String as PropType<Direction>,
      default: 'vertical',
    },
    tableMode: {
      type: Boolean,
      default: false,
    },
    keepOffset: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    sortable: {
      type: Boolean,
      default: true,
    },
    draggable: {
      type: String,
      default: '[role="item"]',
    },
    delay: {
      type: Number,
    },
    animation: {
      type: Number,
      default: 150,
    },
    debounceTime: {
      type: Number,
    },
    throttleTime: {
      type: Number,
    },
    autoScroll: {
      type: Boolean,
      default: true,
    },
    scrollSpeed: {
      type: Object,
      default: () => ({ x: 10, y: 10 }),
    },
    scrollThreshold: {
      type: Number,
      default: 55,
    },
    appendToBody: {
      type: Boolean,
      default: false,
    },
    delayOnTouchOnly: {
      type: Boolean,
      default: false,
    },
    dropOnAnimationEnd: {
      type: Boolean,
      default: true,
    },
    rootTag: {
      type: String,
      default: 'div',
    },
    wrapTag: {
      type: String,
      default: 'div',
    },
    wrapClass: {
      type: String,
    },
    wrapStyle: {
      type: Object,
      default: () => ({}),
    },
    ghostClass: {
      type: String,
    },
    ghostStyle: {
      type: Object,
      default: () => ({}),
    },
    chosenClass: {
      type: String,
    },
    placeholderClass: {
      type: String,
    },
  },
  emits: ['update:modelValue', 'top', 'bottom', 'scroll', 'drag', 'drop', 'rangeChange'],
  setup(props, { emit: setupEmit, slots, expose }) {
    const emit = setupEmit as VirtualListEmit;

    const list = ref<any[]>([]);
    const range = ref<Range>({ start: 0, end: props.keeps - 1, front: 0, behind: 0 });
    const dragging = ref<KeyValueType>();
    const rootElRef = ref<HTMLElement>();
    const wrapElRef = ref<HTMLElement>();

    function getSize(key: KeyValueType) {
      return core?.virtual.getSize(key) ?? 0;
    }

    function getOffset() {
      return core?.virtual.getOffset() ?? 0;
    }

    function getClientSize() {
      return core?.virtual.getClientSize() ?? 0;
    }

    function getScrollSize() {
      return core?.virtual.getScrollSize() ?? 0;
    }

    function scrollToKey(key: KeyValueType, align?: 'top' | 'bottom' | 'auto') {
      const index = uniqueKeys.indexOf(key);
      if (index > -1) {
        core?.virtual.scrollToIndex(index, align);
      }
    }

    function scrollToOffset(offset: number) {
      core?.virtual.scrollToOffset(offset);
    }

    function scrollToIndex(index: number, align?: 'top' | 'bottom' | 'auto') {
      core?.virtual.scrollToIndex(index, align);
    }

    function scrollToTop() {
      scrollToOffset(0);
    }

    function scrollToBottom() {
      core?.virtual.scrollToBottom();
    }

    const exposeMethods: VirtualListExpose = {
      getSize,
      getOffset,
      getClientSize,
      getScrollSize,
      scrollToTop,
      scrollToBottom,
      scrollToKey,
      scrollToIndex,
      scrollToOffset,
    };

    expose(exposeMethods);

    // ========================================== model change ==========================================
    watch(
      () => props.modelValue,
      () => {
        onModelUpdate();
      },
      {
        deep: true,
      }
    );

    onBeforeMount(() => {
      onModelUpdate();
    });

    // set back offset when awake from keep-alive
    onActivated(() => {
      if (!core) return;

      scrollToOffset(core.virtual.offset);
      core.virtual.addScrollEventListener();
    });

    onDeactivated(() => {
      core?.virtual.removeScrollEventListener();
    });

    onMounted(() => {
      initCoreService();
    });

    onUnmounted(() => {
      core?.destroy();
    });

    let uniqueKeys: KeyValueType[] = [];
    let lastListLength: number = 0;
    let listLengthWhenTopLoading: number = 0;

    const onModelUpdate = () => {
      const data = getList(props.modelValue);
      if (!data) return;

      list.value = data;
      updateUniqueKeys();
      detectRangeChange(lastListLength, data.length);

      // if auto scroll to the last offset
      if (listLengthWhenTopLoading && props.keepOffset) {
        const index = data.length - listLengthWhenTopLoading;
        if (index > 0) {
          scrollToIndex(index);
        }
        listLengthWhenTopLoading = 0;
      }

      lastListLength = data.length;
    };

    const getItemKey = (item: any) => {
      if (typeof props.dataKey === 'function') {
        return props.dataKey(item);
      }

      return getDataKey(item, props.dataKey);
    };

    const updateUniqueKeys = () => {
      const len = list.value.length;
      const keys = new Array(len);

      for (let i = 0; i < len; i++) {
        keys[i] = getItemKey(list.value[i]);
      }

      uniqueKeys = keys;
      core?.option('uniqueKeys', uniqueKeys);
    };

    const detectRangeChange = (oldListLength: number, newListLength: number) => {
      if (!oldListLength && !newListLength) {
        return;
      }

      if (oldListLength === newListLength) {
        return;
      }

      let start = range.value.start;
      if (
        oldListLength > props.keeps &&
        newListLength > oldListLength &&
        range.value.end === oldListLength - 1 &&
        core?.virtual.isReachedBottom()
      ) {
        start++;
      }

      core?.virtual.updateRange(start);
    };

    // ========================================== virtual sortable ==========================================
    let core: CoreService<KeyValueType>;

    const coreAttributes = computed(() => {
      return [...VirtualAttrs, ...SortableAttrs].reduce((res, key) => {
        res[key] = props[key];
        return res;
      }, {} as CoreOptions<KeyValueType>);
    });

    watch(coreAttributes, (newVal, oldVal) => {
      if (!core) return;

      for (let key in newVal) {
        if (Object.is(newVal[key], oldVal[key])) continue;

        let value = newVal[key];
        if (key === 'scroller' && !value) {
          value = rootElRef.value;
        }

        core.option(key as keyof CoreOptions<KeyValueType>, value);
      }
    });

    const onScroll = (event: ScrollEvent) => {
      emit('scroll', event);

      listLengthWhenTopLoading = 0;
      if (!!list.value.length && event.top) {
        listLengthWhenTopLoading = list.value.length;
        emit('top');
      } else if (event.bottom) {
        emit('bottom');
      }
    };

    const onUpdate = (newRange: Range, changed: boolean) => {
      range.value = newRange;

      changed && emit('rangeChange', newRange);
    };

    const onItemResized = (size: number, key: KeyValueType) => {
      // ignore changes for dragging element
      if (!core || key === dragging.value) {
        return;
      }

      const sizes = core.virtual.sizes.size;
      core.virtual.updateItemSize(key, size);

      if (sizes === props.keeps - 1 && list.value.length > props.keeps) {
        core.virtual.updateRange(range.value.start);
      }
    };

    const onDrag = (event: DragEvent<KeyValueType>) => {
      const { key, index } = event;
      const item = list.value[index];

      Sortable.store.draggingItem = item;
      dragging.value = key;

      emit('drag', { ...event, item });
    };

    const onDrop = (event: DropEvent<KeyValueType>) => {
      dragging.value = undefined;

      const item = Sortable.store.draggingItem;
      const { oldIndex, newIndex } = event;

      const oldList = [...list.value];
      const newList = [...list.value];

      if (oldIndex === -1) {
        newList.splice(newIndex, 0, item);
      } else if (newIndex === -1) {
        newList.splice(oldIndex, 1);
      } else {
        newList.splice(oldIndex, 1);
        newList.splice(newIndex, 0, item);
      }

      if (event.changed) {
        emit('update:modelValue', newList);
      }
      emit('drop', { ...event, item, list: newList, oldList });
    };

    const initCoreService = () => {
      core = new CoreService(rootElRef.value!, {
        ...coreAttributes.value,
        wrapper: wrapElRef.value!,
        scroller: props.scroller || rootElRef.value!,
        uniqueKeys: uniqueKeys,
        ghostContainer: wrapElRef.value,
        onDrag,
        onDrop,
        onScroll,
        onUpdate,
      });
    };

    // ========================================== layout ==========================================
    const isHorizontal = computed(() => props.direction !== 'vertical');

    const rootElStyle = computed(() => {
      if (props.scroller || props.tableMode) return {};

      return { overflow: isHorizontal.value ? 'auto hidden' : 'hidden auto' };
    });

    const wrapElStyle = computed(() => {
      let padding: string | undefined;
      if (!props.tableMode) {
        padding = isHorizontal.value
          ? `0 ${range.value.behind}px 0 ${range.value.front}px`
          : `${range.value.front}px 0 ${range.value.behind}px`;
      }

      return { ...props.wrapStyle, padding };
    });

    const renderSpacer = (offset: number) => {
      if (props.tableMode) {
        const offsetKey = isHorizontal.value ? 'width' : 'height';
        const tdStyle = { padding: 0, border: 0, [offsetKey]: `${offset}px` };

        return h('tr', {}, [h('td', { style: tdStyle })]);
      }

      return null;
    };

    const renderItems = () => {
      const renders: VNodeChild[] = [];
      const { start, end, front, behind } = range.value;

      renders.push(renderSpacer(front));

      if (slots.item) {
        for (let index = start; index <= end; index++) {
          const item = list.value[index];
          if (item == null) continue;

          const key = getItemKey(item);

          renders.push(
            h(
              Item,
              {
                key: key,
                style: { display: key === dragging.value ? 'none' : undefined },
                itemKey: key,
                isHorizontal: isHorizontal.value,
                onResize: onItemResized,
              },
              {
                default: () => slots.item?.({ item, index, key }),
              }
            )
          );
        }
      }

      renders.push(renderSpacer(behind));

      return renders;
    };

    return () => {
      const { tableMode, rootTag, wrapTag, wrapClass } = props;

      const rootElTag = tableMode ? 'table' : rootTag;
      const wrapElTag = tableMode ? 'tbody' : wrapTag;

      return h(
        rootElTag,
        {
          ref: rootElRef,
          style: rootElStyle.value,
        },
        {
          default: () => [
            slots.header?.(),
            h(
              wrapElTag,
              {
                ref: wrapElRef,
                class: wrapClass,
                style: wrapElStyle.value,
              },
              {
                default: () => renderItems(),
              }
            ),
            slots.footer?.(),
          ],
        }
      );
    };
  },
}) as unknown as {
  new <T = unknown>(props: VirtualListComponent<T>): VirtualListInstance<T>;
};

export type {
  DragEvent,
  DropEvent,
  VirtualListComponent,
  VirtualListEmit,
  VirtualListEmitProps,
  VirtualListEmits,
  VirtualListExpose,
  VirtualListInstance,
  VirtualListProps,
  VirtualListSlots,
} from './interface';
export type { Range, ScrollEvent };

export default VirtualList;
