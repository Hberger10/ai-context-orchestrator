import {z} from "zod";
import {getBinance24hTicker} from "./BinanceServer.js";


export const symbolSchema = z.object({
    symbol: z.string().describe("The trading pair symbol, e.g., BTCUSDT")
});

export async function getBinancePrice(args: any): Promise<{ content: { type: string; text: string }[] }> {
    const { symbol } = symbolSchema.parse(args);
    const response = await getBinance24hTicker(symbol);

    return {
        content: [{
            type: "text",
            text: `The current price of ${symbol} is ${response.lastPrice} USD`
        }]

    }
}

export async function get24BinancePrice(args: any): Promise<{ content: { type: string; text: string }[] }> {
    const { symbol } = symbolSchema.parse(args);
    const response = await getBinance24hTicker(symbol);

    return {
        content: [{
            type: "text",
            text: `The 24h change of ${symbol} is ${response.priceChangePercent}%.`
        }]

    }
}

export function getTools() {
    return [{
        name: "getBinancePrice",
        description: "Get the current price of a cryptocurrency trading pair on Binance.",
        inputSchema: symbolSchema
    }, {
        name: "get24BinancePrice",
        description: "Get the last 24h price change of a cryptocurrency trading pair on Binance.",
        inputSchema: symbolSchema
    }]
}