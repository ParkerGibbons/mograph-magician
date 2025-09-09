<script lang="ts">
	import { mographState, selectPreset } from '../stores/mographStore.js';

	// Placeholder for project save/load; later integrate Supabase
	const state = $state({ name: 'Untitled', saved: false });

	const presets = [
		{ id: 'simple', name: 'Simple Test', description: 'Basic Motion Canvas test' },
		{ id: 'logo', name: 'Motion Canvas Logo', description: 'Simple logo animation' },
		{ id: 'smooth-parallax', name: 'Smooth Parallax', description: 'Layered parallax animation' }
	];

	function save() {
		state.saved = true;
	}
	function load() {
		// TODO: open modal/browser for projects
	}
</script>

<div style="display: flex; flex-direction: column; gap: 12px;">
	<!-- Project Name -->
	<div style="display: flex; align-items: center; gap: 8px;">
		<input
			type="text"
			value={state.name}
			oninput={(e) => (state.name = (e.target as HTMLInputElement).value)}
			style="flex: 1; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
		/>
		<button
			onclick={save}
			title="Save"
			style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);"
			>Save</button
		>
		<button
			onclick={load}
			title="Load"
			style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);"
			>Load</button
		>
	</div>

	<!-- Presets -->
	<div>
		<label style="font-weight: 600; margin-bottom: 8px; display: block;">Presets</label>
		<div style="display: flex; flex-direction: column; gap: 6px;">
			{#each presets as preset}
				<button
					onclick={() => selectPreset(preset.id)}
					style="padding: 8px 12px; border-radius: 6px; border: 1px solid {preset.id ===
					$mographState.selectedPreset
						? 'rgba(0,212,255,0.5)'
						: 'rgba(255,255,255,0.12)'}; background: {preset.id === $mographState.selectedPreset
						? 'rgba(0,212,255,0.08)'
						: 'rgba(255,255,255,0.02)'}; text-align: left;"
				>
					<div style="font-weight: 500; font-size: 14px;">{preset.name}</div>
					<div style="font-size: 12px; opacity: 0.7; margin-top: 2px;">{preset.description}</div>
				</button>
			{/each}
		</div>
	</div>
</div>
