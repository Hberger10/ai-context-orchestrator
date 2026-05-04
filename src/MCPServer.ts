import {Server} from "@modelcontextprotocol/sdk/server";
import { ListToolsRequestSchema,CallToolRequestSchema } from "@modelcontextprotocol/sdk/types";
import {get24BinancePrice, getBinancePrice, getTools} from "./binanceTools.js";

const server = new Server({
    name: "MCP Example Server",
    version: "1.0.0",
},{capabilities: {
    tools: {}
    }
});

server.setRequestHandler(ListToolsRequestSchema, async (request) => {
    return {
        tools: getTools()
    }
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name,arguments: args} = request.params;
    switch(name) {
        case "getBinancePrice":
            return await getBinancePrice(args);
        case "get24BinancePrice":
            return await get24BinancePrice(args);
        default:
            throw new Error(`Tool ${name} not found`);
    }
});

export default server;



