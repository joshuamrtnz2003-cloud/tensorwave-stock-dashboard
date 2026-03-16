# TensorWave Stock Dashboard

A stock dashboard web application built with **Next.js, React, and TypeScript** that allows users to browse stock tickers and view detailed company information with historical price data.

---

## Features

- Browse major stock tickers
- View company information and market data
- Historical stock price charts
- Company logo integration
- Search functionality
- Loading animations while data loads
- Mobile-friendly responsive design

---

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Alpha Vantage API
- Charting library for historical price visualization

---

## Project Structure

app/  
&nbsp;&nbsp;&nbsp;&nbsp;page.tsx – Main dashboard page  
&nbsp;&nbsp;&nbsp;&nbsp;stocks/[symbol]/page.tsx – Dynamic stock details page  

components/  
&nbsp;&nbsp;&nbsp;&nbsp;StockSearch.tsx – Stock search component  
&nbsp;&nbsp;&nbsp;&nbsp;StockChart.tsx – Historical price chart  
&nbsp;&nbsp;&nbsp;&nbsp;LoadingSpinner.tsx – Loading animation  
&nbsp;&nbsp;&nbsp;&nbsp;mockStockData.ts – Fallback stock data when API limits are reached  

public/  
&nbsp;&nbsp;&nbsp;&nbsp;logos/ – Company logo images  

---

## Running the Project

Install dependencies:
npm install

Run the development server:
npm run dev

Then open:
http://localhost:3000 (or whichever port it opens on)

## Building the Project

To create a prodcution build:
npm run build

---

## Notes

The Alpha Vantage free API has strict rate limits:

- 1 request per second  
- 25 requests per day  

Because of this, the project includes **mock fallback data** when the API limit is reached.

---

## Author

Joshua Martinez  
UNLV Computer Engineering