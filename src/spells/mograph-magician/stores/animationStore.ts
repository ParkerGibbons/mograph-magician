import { writable } from 'svelte/store';

export type InspectorValues = {
  text: string;
  color: string;
  fontSize: number;
};

export const inspectorState = writable<InspectorValues>({
  text: 'Hello World',
  color: '#00D4FF',
  fontSize: 72,
});


