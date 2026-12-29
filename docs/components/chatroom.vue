<template>
  <section class="chat">
    <header class="chat-header">
      <div>
        <h3>Virtual chat room</h3>
        <p>{{ messages.length }} messages rendered by a virtual list</p>
      </div>
      <span class="status" :class="{ busy: loadingHistory }">
        {{ loadingHistory ? 'Loading…' : 'Online' }}
      </span>
    </header>

    <div ref="scrollerRef" class="chat-list">
      <virtual-list
        ref="virtualListRef"
        v-model="messages"
        data-key="id"
        :scroller="scrollerRef"
        :keeps="20"
        :disabled="true"
        :keep-offset="true"
        class="chat-content"
        @top="loadHistory"
      >
        <template #item="{ item }">
          <div class="chat-row" :class="{ mine: item.from === 'me' }">
            <div class="avatar">{{ item.name.charAt(0) }}</div>
            <div class="bubble">
              <div class="meta">
                <span>{{ item.name }}</span>
                <time>{{ item.time }}</time>
              </div>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </template>
      </virtual-list>

      <div class="history-hint">
        {{ loadingHistory ? 'Loading earlier messages…' : hint }}
      </div>
    </div>

    <form class="composer" @submit.prevent="send">
      <input v-model="draft" name="draft" placeholder="Type a message…" autocomplete="off" />
      <button type="submit" :disabled="!draft.trim()">Send</button>
    </form>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { getSentences } from '../public/sentence';

const scrollerRef = ref(null);
const virtualListRef = ref(null);

const messages = ref([]);
const draft = ref('');
const loadingHistory = ref(false);
const oldestMinutesAgo = ref(80);

let sequence = 0;
const names = ['Alice', 'Ben', 'Carol', 'Dave', 'Erin'];

onMounted(() => {
  messages.value = buildHistory(80, oldestMinutesAgo.value);
  scrollToBottomSoon();
});

const hint = computed(() => {
  return oldestMinutesAgo.value < 300
    ? 'Scroll up to load earlier messages'
    : 'Beginning of the conversation';
});

const loadHistory = () => {
  if (loadingHistory.value || oldestMinutesAgo.value >= 300) {
    return;
  }

  loadingHistory.value = true;

  setTimeout(() => {
    const nextOldest = oldestMinutesAgo.value + 20;
    const older = buildHistory(20, nextOldest);
    oldestMinutesAgo.value = nextOldest;
    messages.value = [...older, ...messages.value];
    loadingHistory.value = false;
  }, 500);
};

const send = () => {
  const text = draft.value.trim();
  if (!text) {
    return;
  }

  messages.value = [...messages.value, createMessage(text, 'me', 0)];
  draft.value = '';
  scrollToBottomSoon();

  setTimeout(() => {
    const reply = getSentences(1, 2);
    messages.value = [...messages.value, createMessage(reply, 'them', 0)];
    scrollToBottomSoon();
  }, 700);
};

function buildHistory(count, startMinutesAgo) {
  const result = [];

  for (let i = 0; i < count; i++) {
    const from = (startMinutesAgo - i) % 4 === 0 ? 'me' : 'them';
    const text = getSentences(1, 3);
    result.push(createMessage(text, from, startMinutesAgo - i));
  }

  return result;
}

function createMessage(text, from, minutesAgo) {
  const time = new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    id: `chat-${sequence++}`,
    from,
    name: from === 'me' ? 'Me' : names[sequence % names.length],
    text,
    time,
  };
}

function scrollToBottomSoon() {
  setTimeout(() => virtualListRef.value?.scrollToBottom());
}
</script>

<style scoped>
.chat {
  max-width: 720px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.chat-header h3 {
  margin: 0;
  font-size: 16px;
}

.chat-header p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.status {
  flex: none;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}

.status.busy {
  opacity: 0.7;
}

.chat-list {
  height: 520px;
  overflow: hidden auto;
  background: var(--vp-c-bg);
}

.chat-content {
  min-height: 100%;
}

.chat-row {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 8px 20px;
}

.chat-row.mine {
  flex-direction: row-reverse;
}

.avatar {
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 13px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-alt);
}

.mine .avatar {
  color: var(--vp-c-bg);
  background: var(--vp-c-brand-1);
}

.bubble {
  max-width: 75%;
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.bubble p {
  margin: 4px 0 0;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.mine .bubble {
  color: var(--vp-c-bg);
  border-color: transparent;
  background: var(--vp-c-brand-1);
}

.meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  line-height: 16px;
  color: var(--vp-c-text-2);
}

.mine .meta {
  color: var(--vp-c-bg);
}

.history-hint {
  position: sticky;
  bottom: 0;
  padding: 8px 20px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 12px;
  text-align: center;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
}

.composer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.composer input {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  outline: none;
  font: inherit;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}

.composer button {
  height: 38px;
  padding: 0 18px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  color: var(--vp-c-bg);
  background: var(--vp-c-brand-1);
  cursor: pointer;
}

.composer button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
