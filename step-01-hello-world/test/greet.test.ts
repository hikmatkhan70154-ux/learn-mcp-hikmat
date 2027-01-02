import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

async function greet(name: string, id: number): Promise<string> {
	const response = await exports.default.fetch("http://localhost/mcp", {
		method: "POST",
		headers: {
			// Real clients always send Host; the test has to add it.
			host: "localhost",
			"content-type": "application/json",
			accept: "application/json, text/event-stream",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: { name: "greet", arguments: { name } },
		}),
	});
	return response.text();
}

it("gives each of 20 concurrent calls its own name", async () => {
	const names = Array.from({ length: 20 }, (_, i) => `User-${i + 1}`);
	const replies = await Promise.all(names.map((name, i) => greet(name, i + 1)));

	for (const [i, reply] of replies.entries()) {
		// The "!" stops User-1 from also matching User-10.
		expect(reply).toContain(`Assalam-o-alaikum, ${names[i]}!`);
		expect(reply).toContain(`"id":${i + 1}}`);
	}
});
