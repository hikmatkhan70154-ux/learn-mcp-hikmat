import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// Runs once per request, so no two users ever share a server object.
function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	// Names, descriptions and schemas are what the model reads to pick a tool.
	server.registerTool(
		"greet",
		{
			title: "Greet",
			description:
				"Greet a person by name in Roman Urdu. Use when the user asks to greet or welcome someone. Not for questions about the time or date.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("Name of the person to greet"),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		({ name }) => {
			const greeting = `Assalam-o-alaikum, ${name}! Khush aamdeed.`;
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get current time",
			description:
				"Get the current date and time in a timezone. Use when the user asks what time or date it is, now or in a city or country.",
			inputSchema: z.object({
				timezone: z
					.string()
					.max(64)
					.optional()
					.describe("IANA timezone name, for example Asia/Karachi. Defaults to UTC."),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		({ timezone = "UTC" }) => {
			let time: string;
			try {
				time = new Intl.DateTimeFormat("en-GB", {
					timeZone: timezone,
					dateStyle: "full",
					timeStyle: "long",
				}).format(new Date());
			} catch {
				// Intl throws on an unknown zone; tell the model how to fix the call.
				return {
					content: [
						{
							type: "text",
							text: `Unknown timezone "${timezone}". Use an IANA name such as Asia/Karachi or Europe/London.`,
						},
					],
					isError: true,
				};
			}
			return {
				content: [{ type: "text", text: `${time} (${timezone})` }],
				structuredContent: { timezone, time },
			};
		},
	);

	return server;
}

// Holds no request data, so it is safe to build once. It serves /mcp and
// answers 404 for every other path.
const handler = createMcpHandler(createServer);

export default {
	fetch: (request, env, ctx) => handler(request, env, ctx),
} satisfies ExportedHandler;
