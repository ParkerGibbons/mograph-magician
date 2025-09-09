import motionCanvas from '@motion-canvas/vite-plugin';
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
	plugins: [
		motionCanvas({
			project: [
				resolve(__dirname, 'src/logo.project.ts'),
				resolve(__dirname, 'src/smooth-parallax.project.ts')
			]
		})
	],
	build: {
		outDir: resolve(__dirname, '../static/mc-projects'),
		emptyOutDir: false
	}
});
