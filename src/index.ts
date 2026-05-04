import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js";
import server from "./MCPServer.js";

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    
}

main().catch((error) => {
    console.error("Error starting server:", error);
    process.exit(1);
});


