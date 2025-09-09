<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Textarea } from '$lib/components/ui/textarea';
	import { Button } from '$lib/components/ui/button';
	import MotionCanvasRenderer from '../spells/mograph-magician/components/MotionCanvasRenderer.svelte';
	import CodeEditor from '../spells/mograph-magician/components/CodeEditor.svelte';
	import {
		mographState,
		addMessage,
		beginAssistantMessage,
		appendAssistantChunk
	} from '../spells/mograph-magician/stores/mographStore';
	import { get } from 'svelte/store';

	let prompt = '';
	let motionSrc = '';
	let preset = '';

	const presets = [
		{ label: 'Debug Test', value: '/mc-projects/debug/index.mjs' },
		{ label: 'Simple Test', value: '/mc-projects/simple/index.mjs' },
		{ label: 'Motion Canvas Logo', value: '/mc-projects/logo/index.mjs' },
		{ label: 'Smooth Parallax', value: '/mc-projects/smooth-parallax/index.mjs' }
	];

	function loadPreset() {
		motionSrc = preset;
	}

	async function sendPrompt() {
		const trimmed = prompt.trim();
		if (!trimmed) return;
		addMessage({ role: 'user', content: trimmed });
		prompt = '';
		beginAssistantMessage();

		try {
			const res = await fetch('/api/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					messages: get(mographState).messages.map((msg) => ({
						role: msg.role,
						parts: msg.parts || [{ type: 'text', text: msg.content }]
					}))
				})
			});
			if (!res.ok) {
				throw new Error(`HTTP ${res.status}: ${res.statusText}`);
			}
			if (!res.body) return;
			const reader = res.body.getReader();
			const decoder = new TextDecoder();
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				appendAssistantChunk(decoder.decode(value));
			}
		} catch (error) {
			console.error('Chat error:', error);
			appendAssistantChunk(`\n\nError: ${error.message}`);
		}
	}
</script>

<div
	style="display: grid; grid-template-columns: 420px 1fr; gap: 12px; min-height: 100vh; padding: 12px;"
>
	<div style="display: flex; flex-direction: column; gap: 12px;">
		<Card>
			<CardHeader>
				<CardTitle>Project</CardTitle>
			</CardHeader>
			<CardContent>
				<Input placeholder="Untitled" />
				<div style="display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 8px;">
					<select bind:value={preset} style="padding: 8px; border-radius: 8px;">
						<option value="">Select preset…</option>
						{#each presets as p}
							<option value={p.value}>{p.label}</option>
						{/each}
					</select>
					<Button onclick={loadPreset}>Load</Button>
				</div>
				<div style="display: flex; gap: 8px; margin-top: 8px;">
					<Button>Save</Button>
					<Button variant="secondary">Load</Button>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Chat</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					style="display: flex; flex-direction: column; gap: 8px; max-height: 240px; overflow: auto;"
				>
					{#each $mographState.messages as m}
						<div style="font-size: 12px; opacity: 0.8;">{m.role}</div>
						<div style="white-space: pre-wrap;">{m.content}</div>
					{/each}
				</div>
				<Textarea rows={4} placeholder="Describe your animation…" bind:value={prompt} />
				<div style="display: flex; justify-content: flex-end; margin-top: 8px;">
					<Button onclick={sendPrompt}>Send</Button>
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Inspector</CardTitle>
			</CardHeader>
			<CardContent>
				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
					<Input placeholder="Text" />
					<Input type="color" value="#00D4FF" />
					<Input type="number" placeholder="Font Size" value="72" />
				</div>
			</CardContent>
		</Card>

		<Card>
			<CardHeader>
				<CardTitle>Export</CardTitle>
			</CardHeader>
			<CardContent>
				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
					<select style="padding: 8px; border-radius: 8px;">
						<option>720p</option>
						<option selected>1080p</option>
						<option>4K</option>
					</select>
					<select style="padding: 8px; border-radius: 8px;">
						<option>24</option>
						<option selected>30</option>
						<option>60</option>
					</select>
				</div>
				<div style="display: flex; justify-content: flex-end; margin-top: 8px;">
					<Button>Export</Button>
				</div>
			</CardContent>
		</Card>
	</div>

	<div style="display: grid; grid-template-rows: 1fr 360px; gap: 12px;">
		<Card style="overflow: hidden;">
			<CardHeader>
				<CardTitle>Preview</CardTitle>
			</CardHeader>
			<CardContent style="height: 100%;">
				<MotionCanvasRenderer src={motionSrc} />
			</CardContent>
		</Card>

		<Card style="overflow: hidden;">
			<CardHeader>
				<CardTitle>Code</CardTitle>
			</CardHeader>
			<CardContent style="height: 100%;">
				<CodeEditor />
			</CardContent>
		</Card>
	</div>
</div>
