<script lang="ts">
	// Monaco will be integrated; for now, show a readonly code area
	const defaultCode = `// Motion Canvas scene placeholder\nexport default function* scene(view) {\n  // TODO: generated code will render here\n}`;
	let { code = defaultCode } = $props();
</script>

<div style="display: flex; flex-direction: column; height: 100%;">
	<div
		style="padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.08); font-weight: 600;"
	>
		Code
	</div>
	<pre
		style="margin: 0; padding: 12px; white-space: pre; overflow: auto; flex: 1; background: rgba(255,255,255,0.02);">
{code}
  </pre>
</div>
