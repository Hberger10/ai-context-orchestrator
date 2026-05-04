import axios from "axios";
import { symbol } from "zod";
import { symbolSchema } from "./binanceTools.js";

interface Binance24hticker {
    symbol: string;
    priceChangePercent: string;
    lastPrice: string;
    
}

export async function getBinance24hTicker(symbol: string): Promise<Binance24hticker> {
    const response = await axios.get(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`);
    return response.data;
}
