import { h, defineComponent, PropType } from 'vue';
import type { KeyValueType } from './interface';

type CallFun = (vnodeEl: HTMLElement) => void;

type SlotFuns = Record<'mounted' | 'updated' | 'unmounted', CallFun>;

const createSlot = ({ mounted, updated, unmounted }: SlotFuns) => {
  return defineComponent({
    props: ['vnode'],
    mounted() {
      mounted(this.$el);
    },
    updated() {
      updated(this.$el);
    },
    unmounted() {
      unmounted(this.$el);
    },
    render(props) {
      return props.vnode;
    },
  });
};

const Item = defineComponent({
  props: {
    itemKey: {
      type: [String, Number] as PropType<KeyValueType>,
      default: undefined,
    },
    isHorizontal: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['resize'],
  setup(props, { emit, slots }) {
    let observer: ResizeObserver | null = null;

    const onSizeChange = (el: HTMLElement) => {
      const sizeKey = props.isHorizontal ? 'offsetWidth' : 'offsetHeight';
      const size = el ? el[sizeKey] : 0;
      emit('resize', size, props.itemKey);
    };

    const mounted = (el: HTMLElement) => {
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(() => {
          onSizeChange(el);
        });
        el && observer.observe(el);
      }
    };

    const updated = (el: HTMLElement) => {
      onSizeChange(el);
    };

    const unmounted = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    };

    const customSlot = createSlot({ mounted, updated, unmounted });

    return () => {
      const [defaultSlot] = slots.default?.() || [];
      return h(
        customSlot,
        {
          key: props.itemKey,
          role: 'item',
          vnode: defaultSlot,
          'data-key': props.itemKey,
        },
        { default: () => slots.default?.() }
      );
    };
  },
});

export default Item;
