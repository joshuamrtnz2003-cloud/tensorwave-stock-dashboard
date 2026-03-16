//Import Next.js Link for client-side navigation
import Link from "next/link";

//Import the stock search component used to jump directly to a ticker
import StockSearch from "@/components/StockSearch";

//List of supported stock symbols displayed on the dashboard
//These correspond to logos stored in /public/logos/
const stocks = [
  "AAPL",
  "MSFT",
  "NVDA",
  "AMD",
  "GOOGL",
  "AMZN",
  "META",
  "TSLA",
  "NFLX",
  "JPM",
  "DIS",
  "ORCL",
  "IBM",
  "INTC",
  "UBER",
];

export default function Home() {
  return (
    //Main page container
    //Provides full-page background and responsive padding
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        {/* -------------------------------
           Page Header / Title Section
           Displays the dashboard title
           and short description
        -------------------------------- */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            TensorWave Stock Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Browse stock tickers and view company details with historical price data.
          </p>
        </div>

        {/* -------------------------------
           Stock Search Component
           Allows users to directly search
           for a stock ticker
        -------------------------------- */}
        <StockSearch />

        {/* -------------------------------
           Stock Grid Layout
           Responsive grid displaying
           clickable stock cards
        -------------------------------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

          {/* Loop through the list of stock symbols */}
          {stocks.map((stock) => (

            //Each stock card links to its detail page
            <Link
              key={stock}
              href={`/stocks/${stock}`}
              prefetch={false}

              /* Card styling
                 - smooth hover animation
                 - subtle lift effect
                 - enhanced shadow for interactivity
              */
              className="group rounded-2xl bg-white p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
            >

              {/* Card content layout */}
              <div className="flex items-center gap-4">

                {/* Company Logo */}
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-white">
                  <img
                    src={`/logos/${stock.toLowerCase()}.png`}
                    alt={`${stock} logo`}
                    className="max-h-10 max-w-10 object-contain"
                  />
                </div>

                {/* Stock Symbol + Description */}
                <div className="min-w-0">
                  <h2 className="truncate text-xl font-semibold text-gray-900 transition group-hover:text-blue-600 sm:text-2xl">
                    {stock}
                  </h2>
                  <p className="text-sm text-gray-500">
                    View Company Overview
                  </p>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}