<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	let { src = '' } = $props();
	let ready = $state(false);
	let error = $state<string | null>(null);

	onMount(async () => {
		if (!browser) return;
		try {
			await import('@motion-canvas/player');
			await customElements.whenDefined('motion-canvas-player');
			ready = true;
			console.log('Motion Canvas player loaded successfully');
		} catch (err) {
			console.error('Failed to load motion-canvas-player', err);
			error = 'Failed to load Motion Canvas player';
		}
	});

	// Watch for src changes and log them
	$effect(() => {
		if (src) {
			console.log('Loading Motion Canvas project from:', src);
		}
	});
</script>

{#if error}
	<div
		style="display: grid; place-items: center; width: 100%; aspect-ratio: 16/9; background: rgba(255,0,0,0.1); border: 1px solid rgba(255,0,0,0.3);"
	>
		<div style="opacity: 0.8; font-size: 14px; color: #ff6b6b; text-align: center;">
			<div style="font-weight: 600; margin-bottom: 4px;">Error</div>
			<div>{error}</div>
		</div>
	</div>
{:else if ready && src}
	<motion-canvas-player
		{src}
		auto
		style="display:block; width: 100%; aspect-ratio: 16/9;"
		onerror={(e) => {
			console.error('Motion Canvas player error:', e);
			console.error('Error details:', e.detail);
			console.error('Event type:', e.type);
			console.error('Event target:', e.target);
			error = `Failed to load animation: ${e.detail?.message || e.message || 'Unknown error'}`;
		}}
		onload={() => {
			console.log('Motion Canvas project loaded successfully');
			error = null; // Clear any previous errors
		}}
		onloadstart={() => {
			console.log('Motion Canvas project loading started');
		}}
	></motion-canvas-player>
{:else}
	<div
		style="display: grid; place-items: center; width: 100%; aspect-ratio: 16/9; background: rgba(255,255,255,0.03);"
	>
		<div style="opacity: 0.7; font-size: 12px;">
			{ready ? 'Select a preset to load' : 'Loading preview…'}
		</div>
	</div>
{/if}

<!-- If no src is provided, the player will show an error state; we can later point this to a built project bundle. -->
