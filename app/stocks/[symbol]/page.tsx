import Link from "next/link";
import StockChart from "@/components/StockChart";
import { mockOverviews, mockTimeSeries } from "@/components/mockStockData";

/**
 * Stock details page for an individual ticker symbol.
 * Attempts to load live Alpha Vantage data first, then falls back to local mock data
 * when the API limit is reached or the response is unavailable.
 */
export default async function StockDetailsPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;

  //Formats large market cap values into human-readable strings (T, B, M).
  function formatMarketCap(value: string) {
    const num = Number(value);

    if (num >= 1_000_000_000_000) {
      return `$${(num / 1_000_000_000_000).toFixed(2)}T`;
    }

    if (num >= 1_000_000_000) {
      return `$${(num / 1_000_000_000).toFixed(2)}B`;
    }

    if (num >= 1_000_000) {
      return `$${(num / 1_000_000).toFixed(2)}M`;
    }

    return `$${num}`;
  }

  //Adds thousands separators to raw volume values for readability.
  function formatVolume(value: string) {
    return Number(value).toLocaleString();
  }

  const overviewRes = await fetch(
    `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=RGRNPC8C4416GQD1`,
    { cache: "no-store" }
  );

  //Small delay helps avoid hitting Alpha Vantage's per-second rate limit too aggressively.
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const pricesRes = await fetch(
    `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=RGRNPC8C4416GQD1`,
    { cache: "no-store" }
  );

  const overviewApiData = await overviewRes.json();
  const pricesApiData = await pricesRes.json();

  //Detects common Alpha Vantage failure cases such as rate limits or empty payloads.
  const overviewFailed =
    overviewApiData.Note ||
    overviewApiData["Error Message"] ||
    overviewApiData["Information"] ||
    Object.keys(overviewApiData).length === 0;

  const pricesFailed =
    pricesApiData.Note ||
    pricesApiData["Error Message"] ||
    pricesApiData["Information"] ||
    !pricesApiData["Time Series (Daily)"];

  const overview = overviewFailed
    ? mockOverviews[symbol] || mockOverviews["AAPL"]
    : overviewApiData;

  const pricesData = pricesFailed
    ? { "Time Series (Daily)": mockTimeSeries }
    : pricesApiData;

  const timeSeries = pricesData["Time Series (Daily)"] || {};
  const priceEntries = Object.entries(timeSeries).slice(0, 20);

  //Prepares the most recent 30 closing prices for the chart component.
  const chartData = Object.entries(timeSeries)
    .slice(0, 30)
    .map(([date, values]: [string, any]) => ({
      date,
      close: parseFloat(values["4. close"]),
    }))
    .reverse();

  const latestEntry = priceEntries[0] as [string, any] | undefined;
  const latestClose = latestEntry
    ? parseFloat(latestEntry[1]["4. close"])
    : null;

  let latestPercentChange = "N/A";

  //Compares the latest close against the previous trading day.
  if (priceEntries.length > 1) {
    const currentClose = parseFloat(
      (priceEntries[0] as [string, any])[1]["4. close"]
    );
    const previousClose = parseFloat(
      (priceEntries[1] as [string, any])[1]["4. close"]
    );

    latestPercentChange =
      (((currentClose - previousClose) / previousClose) * 100).toFixed(2) + "%";
  }

  const latestPercentClass =
    latestPercentChange === "N/A"
      ? "text-black"
      : latestPercentChange.startsWith("-")
      ? "text-red-600"
      : "text-green-600";

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-5 shadow-md sm:p-8">
        <Link
          href="/"
          className="mb-6 inline-block rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-300"
        >
          ← Back to Dashboard
        </Link>

        <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-gray-200 sm:h-20 sm:w-20">
              <img
                src={`/logos/${symbol.toLowerCase()}.png`}
                alt={`${symbol} logo`}
                className="max-h-12 max-w-12 object-contain sm:max-h-14 sm:max-w-14"
              />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-black sm:text-5xl">
                {symbol}
              </h1>
              <p className="mt-2 text-lg text-gray-700 sm:text-xl">
                {overview.Name || "N/A"}
              </p>
              <span className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {overview.Exchange || "N/A"}
              </span>
            </div>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm text-gray-500">Latest Close</p>
            <p className="text-2xl font-bold text-black sm:text-3xl">
              {latestClose !== null ? `$${latestClose.toFixed(2)}` : "N/A"}
            </p>
            <p
              className={`mt-1 text-base font-medium sm:text-lg ${latestPercentClass}`}
            >
              {latestPercentChange}
            </p>
          </div>
        </div>

        {(overviewFailed || pricesFailed) && (
          <div className="mt-6 rounded-lg bg-yellow-100 p-4 text-black">
            <p className="font-semibold">API Rate Limit Reached</p>
            <p className="mt-2 text-sm">
              Alpha Vantage free-tier limits allow only 1 request per second and
              25 requests per day. Some data may be temporarily unavailable.
              Fallback data may be displayed during development.
            </p>
          </div>
        )}

        <div className="mt-8 space-y-3 text-sm text-black sm:text-base">
          <p>
            <strong>Name:</strong> {overview.Name || "N/A"}
          </p>
          <p>
            <strong>Asset Type:</strong> {overview.AssetType || "N/A"}
          </p>
          <p>
            <strong>Exchange:</strong> {overview.Exchange || "N/A"}
          </p>
          <p>
            <strong>Sector:</strong> {overview.Sector || "N/A"}
          </p>
          <p>
            <strong>Industry:</strong> {overview.Industry || "N/A"}
          </p>
          <p>
            <strong>Market Cap:</strong>{" "}
            {overview.MarketCapitalization
              ? formatMarketCap(overview.MarketCapitalization)
              : "N/A"}
          </p>
        </div>

        <p className="mt-8 text-sm leading-7 text-black sm:text-base sm:leading-8">
          {overview.Description || "N/A"}
        </p>

        <h2 className="mt-12 text-2xl font-bold text-black">
          Historical Prices
        </h2>

        {chartData.length > 0 && <StockChart data={chartData} />}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse">
            <thead>
              <tr className="bg-gray-200 text-black">
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Close</th>
                <th className="p-3 text-left">Volume</th>
                <th className="p-3 text-left">% Change</th>
              </tr>
            </thead>
            <tbody>
              {priceEntries.map((entry, index) => {
                const [date, dailyData] = entry as [string, any];
                const close = parseFloat(dailyData["4. close"]);
                const volume = dailyData["5. volume"];

                let percentChange = "N/A";

                if (index < priceEntries.length - 1) {
                  const nextEntry = priceEntries[index + 1] as [string, any];
                  const prevClose = parseFloat(nextEntry[1]["4. close"]);

                  percentChange =
                    (((close - prevClose) / prevClose) * 100).toFixed(2) + "%";
                }

                const percentChangeClass =
                  percentChange === "N/A"
                    ? "text-black"
                    : percentChange.startsWith("-")
                    ? "text-red-600"
                    : "text-green-600";

                return (
                  <tr key={date} className="border-b text-black">
                    <td className="p-3">{date}</td>
                    <td className="p-3">${close.toFixed(2)}</td>
                    <td className="p-3">{formatVolume(volume)}</td>
                    <td className={`p-3 font-medium ${percentChangeClass}`}>
                      {percentChange}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}