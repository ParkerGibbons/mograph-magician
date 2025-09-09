import { makeScene2D, Txt } from '@motion-canvas/2d';
import { makeProject } from '@motion-canvas/core';

export default makeProject({
	scenes: [
		makeScene2D(function* (view) {
			const t = new Txt({ text: 'Motion Canvas Logo', fontSize: 64, fill: '#00D4FF' });
			view.add(t);
			yield* t.scale(1.2, 1);
		})
	]
});
