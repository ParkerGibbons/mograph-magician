import { writable } from 'svelte/store';

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  parts?: Array<{ type: 'text'; text: string }>;
  createdAt: number;
};

export type GeneratedCode = {
  code: string;
  error?: string;
};

export type MographState = {
  messages: ChatMessage[];
  generated: GeneratedCode;
  selectedPreset: string | null;
};

export const mographState = writable<MographState>({
  messages: [],
  generated: { code: '' },
  selectedPreset: null,
});

export function addMessage(message: Omit<ChatMessage, 'id' | 'createdAt'>) {
  mographState.update((state) => ({
    ...state,
    messages: [
      ...state.messages,
      { 
        id: crypto.randomUUID(), 
        createdAt: Date.now(), 
        ...message,
        parts: message.parts || [{ type: 'text', text: message.content }]
      },
    ],
  }));
}

export function setGenerated(code: string, error?: string) {
  mographState.update((state) => ({ ...state, generated: { code, error } }));
}

export function beginAssistantMessage() {
  addMessage({ role: 'assistant', content: '' });
}

export function appendAssistantChunk(chunk: string) {
  mographState.update((state) => {
    const messages = state.messages.slice();
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === 'assistant') {
        messages[i] = { ...messages[i], content: messages[i].content + chunk };
        break;
      }
    }
    return { ...state, messages };
  });
}

export function selectPreset(preset: string) {
  mographState.update((state) => ({ ...state, selectedPreset: preset }));
}


