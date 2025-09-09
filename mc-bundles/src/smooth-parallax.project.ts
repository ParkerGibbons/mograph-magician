import { makeScene2D, Rect } from '@motion-canvas/2d';
import { makeProject } from '@motion-canvas/core';

export default makeProject({
	scenes: [
		makeScene2D(function* (view) {
			const bg = new Rect({ fill: '#111', size: [1280, 720] });
			view.add(bg);
		})
	]
});
