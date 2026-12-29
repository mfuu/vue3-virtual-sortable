import type { Direction, EventType, Group, ScrollSpeed, SortableEvent } from 'sortable-dnd';
import type { AllowedComponentProps, ComponentCustomProps, VNodeChild, VNodeProps } from 'vue';
import type { KeyPath, Range, ScrollEvent } from './core';

export type LockAxis = 'x' | 'y';

export type KeyValueType = any;

export type DataKey<T> = KeyPath<T> | ((item: T) => KeyValueType);

export interface DragEvent<T> {
  key: KeyValueType;
  index: number;
  item: T;
  event: SortableEvent;
}

export interface DropEvent<T> {
  key: KeyValueType;
  list: T[];
  item: T;
  oldList: T[];
  event: SortableEvent;
  changed: boolean;
  oldIndex: number;
  newIndex: number;
}

export interface VirtualListProps<T = unknown>
  extends VNodeProps,
    AllowedComponentProps,
    ComponentCustomProps {
  modelValue: T[];
  dataKey: DataKey<T>;
  tableMode?: boolean;

  size?: number;
  keeps?: number;
  buffer?: number;
  group?: string | Group;
  handle?: string | ((event: EventType) => boolean);
  lockAxis?: LockAxis;
  scroller?: Document | HTMLElement;
  direction?: Direction;
  debounceTime?: number;
  throttleTime?: number;

  delay?: number;
  disabled?: boolean;
  sortable?: boolean;
  draggable?: string;
  animation?: number;
  keepOffset?: boolean;
  autoScroll?: boolean;
  scrollSpeed?: ScrollSpeed;
  scrollThreshold?: number;
  appendToBody?: boolean;
  delayOnTouchOnly?: boolean;
  dropOnAnimationEnd?: boolean;

  rootTag?: string;
  wrapTag?: string;
  wrapClass?: string;
  wrapStyle?: Record<string, any>;
  ghostClass?: string;
  ghostStyle?: Partial<CSSStyleDeclaration>;
  chosenClass?: string;
  placeholderClass?: string;
}

export type VirtualListEmits<T = unknown> = {
  'update:modelValue': [value: T[]];
  top: [];
  bottom: [];
  scroll: [event: ScrollEvent];
  drag: [event: DragEvent<T>];
  drop: [event: DropEvent<T>];
  rangeChange: [range: Range];
};

export type VirtualListEmit<T = unknown> = <K extends keyof VirtualListEmits<T>>(
  event: K,
  ...args: VirtualListEmits<T>[K]
) => void;

export type VirtualListEmitProps<T = unknown> = {
  [K in keyof VirtualListEmits<T> as `on${Capitalize<K & string>}`]?: (
    ...args: VirtualListEmits<T>[K]
  ) => void;
};

export interface VirtualListExpose {
  /** Get the size of the current item by unique key value. */
  getSize(key: KeyValueType): number;
  /** Get the current scroll offset. */
  getOffset(): number;
  /** Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`). */
  getClientSize(): number;
  /** Get all scroll size (`scrollHeight` or `scrollWidth`). */
  getScrollSize(): number;
  /** Scroll to the specified `dataKey` position. */
  scrollToKey(key: KeyValueType, align?: 'top' | 'bottom' | 'auto'): void;
  /** Scroll to the specified `index` position. */
  scrollToIndex(index: number, align?: 'top' | 'bottom' | 'auto'): void;
  /** Scroll to the specified offset. */
  scrollToOffset(offset: number): void;
  /** Scroll to the top of the list. */
  scrollToTop(): void;
  /** Scroll to the bottom of the list. */
  scrollToBottom(): void;
}

export interface VirtualListSlots<T> {
  item?: (arg: { item: T; index: number; key: KeyValueType }) => VNodeChild;
  header?: () => VNodeChild;
  footer?: () => VNodeChild;
}

export type VirtualListComponent<T = unknown> = VirtualListProps<T> &
  VirtualListEmitProps<T> & {
    children?: VirtualListSlots<T>;
  };

export interface VirtualListInstance<T = unknown> extends VirtualListExpose {
  $props: VirtualListComponent<T>;
  $emit: VirtualListEmit<T>;
  $slots: VirtualListSlots<T>;
}
