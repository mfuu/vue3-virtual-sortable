<template>
  <div class="oprations">
    <button @click="scrollToIndex">
      scroll to index:
      <input v-model="index" type="number" @click="stopPropagation" />
      align:
      <select v-model="align" @click="stopPropagation">
        <option value="top">top</option>
        <option value="bottom">bottom</option>
        <option value="auto">auto</option>
      </select>
    </button>
    <button @click="scrollToOffset">
      scroll to offset:
      <input v-model="offset" type="number" @click="stopPropagation" />
    </button>
  </div>
  <virtual-list
    ref="virtualRef"
    v-model="list"
    data-key="id"
    handle=".handle"
    chosen-class="chosen"
    class="virtual-list"
  >
    <template v-slot:item="{ item, index, key }">
      <div class="list-item">
        <div class="item-title">
          <span class="index">#{{ item.index }}</span>
          <span class="handle">☰</span>
        </div>
        <p>{{ item.desc }}</p>
      </div>
    </template>
  </virtual-list>
</template>

<script setup>
import { ref } from 'vue';
import { getPageData } from '../public/sentence';

const virtualRef = ref(null);

const list = ref(getPageData(1000, 0));
const index = ref(20);
const offset = ref(5000);
const align = ref('auto');

const stopPropagation = (e) => {
  e.stopPropagation()
}

const scrollToIndex = () => {
  virtualRef.value.scrollToIndex(index.value, align.value);
};

const scrollToOffset = () => {
  virtualRef.value.scrollToOffset(offset.value);
};
</script>

<style scoped>
.oprations {
  padding: 10px 0;
}

.virtual-list {
  height: 500px;
  padding: 5px;
}

.list-item {
  position: relative;
  border-radius: 5px;
  box-shadow: 0 2px 10px -5px var(--vp-c-brand-1);
  padding: 16px;
}

.item-title {
  display: flex;
  justify-content: space-between;
}

.index {
  float: left;
}

.handle {
  cursor: grab;
  text-align: right;
}

.chosen {
  box-shadow: 0 0 0 2px var(--vp-c-brand-1);
}

input,
select {
  min-height: 24px;
  width: 55px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 2px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}

input:hover,
input:active,
input:focus-visible {
  border: 1px solid var(--vp-c-brand-1);
  outline-width: 0;
}

button {
  display: inline-block;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  -webkit-appearance: none;
  text-align: center;
  box-sizing: border-box;
  outline: none;
  margin: 0;
  transition: 0.1s;
  font-weight: 500;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  padding: 12px 20px;
  font-size: 14px;
  border-radius: 4px;
}

button:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-2);
  background-color: var(--vp-c-brand-soft);
}

button+button {
  margin-left: 8px;
}
</style>
