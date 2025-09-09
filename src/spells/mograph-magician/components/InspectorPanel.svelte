<script lang="ts">
	const inspector = $state({
		text: 'Hello World',
		color: '#00D4FF',
		fontSize: 72
	});
</script>

<div style="display: flex; flex-direction: column; gap: 8px;">
	<label style="font-weight: 600;">Inspector</label>
	<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Text</div>
			<input
				type="text"
				value={inspector.text}
				oninput={(e) => (inspector.text = (e.target as HTMLInputElement).value)}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			/>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Color</div>
			<input
				type="color"
				value={inspector.color}
				oninput={(e) => (inspector.color = (e.target as HTMLInputElement).value)}
				style="width: 100%; height: 36px; padding: 0; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			/>
		</div>
		<div>
			<div style="font-size: 12px; opacity: 0.8;">Font Size</div>
			<input
				type="number"
				value={inspector.fontSize}
				oninput={(e) => (inspector.fontSize = Number((e.target as HTMLInputElement).value))}
				style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); background: transparent;"
			/>
		</div>
	</div>
</div>
