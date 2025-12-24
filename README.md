# React Executive Dashboard

This project is a mockup of a business analytics dashboard designed for e-commerce leadership. It provides a high-level view of key performance indicators (KPIs) and operational trends without requiring a live backend connection.

## Business Context
Leadership teams need quick access to high-level metrics to assess the health of the business. This dashboard focuses on actionable insights like revenue trends, order volume, and customer retention. It addresses key business questions such as:
- *Are we profitable?*
- *Which regions are performing best?*
- *How is our customer retention trending?*

## Key Performance Indicators (KPIs)
The dashboard tracks 7 core metrics:

1. **Total Revenue**: The total gross income from all orders in the selected period.
   * *Why it matters*: Top-line growth is the primary indicator of business scale.
2. **Gross Profit**: Revenue minus estimated Cost of Goods Sold.
   * *Why it matters*: Indicates the actual financial health before operating expenses.
3. **Profit Margin**: (Gross Profit / Revenue) * 100.
   * *Why it matters*: Measures efficiency and pricing power.
4. **Total Orders**: Count of individual transactions.
   * *Why it matters*: Indicates operational load and market demand volume.
5. **Conversion Rate**: (Total Orders / Total Visitors) * 100.
   * *Why it matters*: Measures the efficiency of the website in turning traffic into sales.
6. **Average Order Value (AOV)**: Total Revenue / Total Orders.
   * *Why it matters*: Insight into pricing strategy and customer spending habits.
7. **Returning Customers %**: Usage of recurring buyers vs. new buyers.
   * *Why it matters*: High retention suggests strong product/market fit and customer loyalty.

## Features
- **Multi-Dimensional Filtering**: 
  - **Time**: Last 7, 30, or 90 days.
  - **Region**: Filter by North America, Europe, Asia Pacific, etc.
  - **Category**: Filter by Electronics, Fashion, Home, etc.
- **Visualizations**:
  - **Revenue & Profit Trend (Line Chart)**: track growth trajectory and profitability.
  - **Daily Orders (Bar Chart)**: track volume stability.
  - **Sales by Category (Horizontal Bar Chart)**: identify top-performing product lines.
- **Data Quality & Validation**:
  - A dedicated panel displays the status of data integrity checks (e.g., date continuity, negative value detection) to ensure decision-makers trust the numbers.
- **Mock Data Engine**: A contained logical data model generates realistic, randomized transactional data on every load.

## Data Model & Assumptions
Since there is no backend, we simulate a database in `src/data/mockData.js`. 
- **Orders Table**: Contains transactional data (`id`, `amount`, `profit`, `date`, `userId`, `isReturning`, `region`, `category`).
- **Daily Stats Table**: Contains aggregate visitor traffic.
- **Data Quality**: The mock generator ensures no negative values, chronological sorting, and logical relationships (e.g., orders cannot exceed visitors).

## Tech Stack
- **React**: UI Component library.
- **Recharts**: For responsive, composable charting.
- **Lucide React**: For iconography.
- **Vite**: Build tool for fast development.

## Project Structure
```
src/
├── components/
│   └── KPICard.jsx       # Reusable card for single metric
├── data/
│   └── mockData.js       # Data generation, filtering logic, and validation
├── Dashboard.jsx         # Main page view with filters and charts
├── index.css             # Global styles
└── main.jsx              # Entry point
```

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
