import type { RequestHandler } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const { messages = [] } = body as { messages: Array<{ role: string; content?: string; parts?: Array<{ type: string; text: string }> }> };

		const apiKey = process.env.OPENAI_API_KEY;
		if (!apiKey || apiKey === 'sk-test-key' || !apiKey.startsWith('sk-')) {
			// Return a mock response for testing
			const mockText = "Hello! I'm a mock AI response. To get real AI responses, please set a valid OPENAI_API_KEY in your .env.local file.";
			
			// Create a simple streaming response
			const mockResponse = new ReadableStream({
				start(controller) {
					const encoder = new TextEncoder();
					// Send the mock text as a single chunk
					controller.enqueue(encoder.encode(mockText));
					controller.close();
				}
			});
			
			return new Response(mockResponse, {
				headers: {
					'Content-Type': 'text/plain; charset=utf-8',
				},
			});
		}

		// Convert messages to OpenAI format
		const openaiMessages = messages.map(msg => ({
			role: msg.role,
			content: msg.content || (msg.parts?.[0]?.text || '')
		}));

		// Call OpenAI API
		const response = await fetch('https://api.openai.com/v1/chat/completions', {
			method: 'POST',
			headers: {
				'Authorization': `Bearer ${apiKey}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				model: 'gpt-4',
				messages: openaiMessages,
				stream: true,
				temperature: 0.7,
			}),
		});

		if (!response.ok) {
			throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
		}

		// Return streaming response
		return new Response(response.body, {
			headers: {
				'Content-Type': 'text/plain; charset=utf-8',
			},
		});
	} catch (error) {
		console.error('Chat API error:', error);
		return new Response('Internal Server Error', { status: 500 });
	}
};
