import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("https://api.nobitex.ir/v2/orderbook/all", {
      cache: "no-store",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (data && data.USDTIRT) {
      const lastPriceRial = parseFloat(data.USDTIRT.lastTradePrice);
      const tomanPrice = lastPriceRial / 10;
      return NextResponse.json({ price: tomanPrice });
    }

    throw new Error("Invalid exchange response");
  } catch (error) {
    console.error("Exchange API Error:", error);
    return NextResponse.json({ price: 60000, error: true });
  }
}