<script lang="ts">
	import {
		mographState,
		addMessage,
		beginAssistantMessage,
		appendAssistantChunk
	} from '../stores/mographStore.js';

	let { placeholder = 'Describe your animation…' } = $props();
	let message = $state('');
	let isLoading = $state(false);

	async function submit() {
		const trimmed = message.trim();
		if (!trimmed || isLoading) return;

		// Add user message
		addMessage({ role: 'user', content: trimmed });
		const userMessage = trimmed;
		message = '';
		isLoading = true;

		// Begin assistant message
		beginAssistantMessage();

		try {
			const response = await fetch('/api/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					messages: [
						...$mographState.messages.slice(0, -1), // Exclude the empty assistant message we just added
						{
							role: 'user',
							parts: [{ type: 'text', text: userMessage }]
						}
					]
				})
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${response.statusText}`);
			}

			const reader = response.body?.getReader();
			if (!reader) throw new Error('No response body');

			const decoder = new TextDecoder();
			let done = false;

			while (!done) {
				const { value, done: readerDone } = await reader.read();
				done = readerDone;

				if (value) {
					const chunk = decoder.decode(value);
					appendAssistantChunk(chunk);
				}
			}
		} catch (error) {
			console.error('Chat error:', error);
			appendAssistantChunk(`\n\nError: ${error instanceof Error ? error.message : String(error)}`);
		} finally {
			isLoading = false;
		}
	}
</script>

<div style="display: flex; flex-direction: column; gap: 8px;">
	<label style="font-weight: 600;">AI Chat</label>

	<!-- Messages -->
	<div
		style="display: flex; flex-direction: column; gap: 8px; max-height: 200px; overflow-y: auto; margin-bottom: 8px;"
	>
		{#each $mographState.messages as msg}
			<div
				style="padding: 8px 12px; border-radius: 8px; background: {msg.role === 'user'
					? 'rgba(255,255,255,0.04)'
					: 'rgba(0,212,255,0.08)'}; font-size: 14px;"
			>
				<div
					style="font-weight: 600; margin-bottom: 4px; color: {msg.role === 'user'
						? '#fff'
						: '#00D4FF'};"
				>
					{msg.role === 'user' ? 'You' : 'Assistant'}
				</div>
				<div style="white-space: pre-wrap;">
					{msg.content || (msg.role === 'assistant' ? 'Thinking...' : '')}
				</div>
			</div>
		{/each}
	</div>

	<!-- Input -->
	<div style="display: flex; gap: 8px;">
		<input
			type="text"
			{placeholder}
			value={message}
			disabled={isLoading}
			oninput={(e) => (message = (e.target as HTMLInputElement).value)}
			onkeydown={(e) => e.key === 'Enter' && !isLoading && submit()}
			style="flex: 1; padding: 10px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent; opacity: {isLoading
				? 0.5
				: 1};"
		/>
		<button
			onclick={submit}
			disabled={isLoading}
			style="padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); opacity: {isLoading
				? 0.5
				: 1};"
		>
			{isLoading ? '...' : 'Send'}
		</button>
	</div>
</div>
