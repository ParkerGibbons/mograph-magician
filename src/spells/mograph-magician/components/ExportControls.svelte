<script lang="ts">
	import type { ExportSettings } from '../types/mograph';

	const settings: ExportSettings = $state({
		resolution: '1080p',
		framerate: 30,
		duration: 5,
		quality: 'medium',
		format: 'mp4'
	});

	function exportVideo() {
		// TODO: wire to FFmpeg.wasm pipeline
	}
</script>

<div style="display: flex; flex-direction: column; gap: 8px;">
	<label style="font-weight: 600;">Export</label>
	<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Resolution</div>
			<select
				bind:value={settings.resolution}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			>
				<option value="720p">720p</option>
				<option value="1080p">1080p</option>
				<option value="4K">4K</option>
			</select>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Framerate</div>
			<select
				bind:value={settings.framerate}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			>
				<option value={24}>24</option>
				<option value={30}>30</option>
				<option value={60}>60</option>
			</select>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Duration (s)</div>
			<input
				type="number"
				min="1"
				value={settings.duration}
				oninput={(e) => (settings.duration = Number((e.target as HTMLInputElement).value))}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			/>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Quality</div>
			<select
				bind:value={settings.quality}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="high">High</option>
			</select>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Format</div>
			<select
				bind:value={settings.format}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			>
				<option value="mp4">MP4</option>
				<option value="webm">WebM</option>
				<option value="gif">GIF</option>
			</select>
		</div>
	</div>
	<button
		onclick={exportVideo}
		style="padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);"
	>
		Export
	</button>
</div>
