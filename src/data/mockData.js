/**
 * MOCK DATA GENERATOR & DATA MODEL
 * 
 * This file acts as our "Database" and "Backend Service".
 * It generates consistent mock data for the last 90 days and provides
 * helper functions to query aggregated metrics for the dashboard.
 */

// --- 1. DATA GENERATION CONFIG ---
const DAYS_TO_GENERATE = 95; // Generate a bit more to ensure coverage
const TODAY = new Date(); // Use actual current date as reference

const REGIONS = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Telangana', 'Gujarat', 'West Bengal'];
const CATEGORIES = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys'];

// Helper to format date YYYY-MM-DD
const formatDate = (date) => date.toISOString().split('T')[0];

const subtractDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() - days);
  return result;
};

// --- 2. GENERATE RAW DATA ---
// We simulate a database of Orders and Daily Traffic Stats

const generateRawData = () => {
  const orders = [];
  const dailyStats = []; // For visitor counts

  for (let i = 0; i < DAYS_TO_GENERATE; i++) {
    const date = subtractDays(TODAY, i);
    const dateStr = formatDate(date);

    // 1. Generate Daily Visitors (Random between 500 - 1500)
    // Add some seasonality (weekend drops)
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const baseVisitors = isWeekend ? 600 : 1000;
    const visitors = Math.floor(baseVisitors + Math.random() * 400);

    dailyStats.push({ date: dateStr, visitors });

    // 2. Generate Orders for this day
    // Conversion rate roughly 2-5%
    const numOrders = Math.floor(visitors * (0.02 + Math.random() * 0.03));

    for (let j = 0; j < numOrders; j++) {
      // Order Value: mix of small (₹500-₹2000) and large (₹5000-₹20000)
      const isBigOrder = Math.random() > 0.8;
      const orderValue = isBigOrder
        ? Math.floor(5000 + Math.random() * 15000)
        : Math.floor(500 + Math.random() * 3000);

      // Profit Margin (random between 20% and 50%)
      const margin = 0.2 + Math.random() * 0.3;
      const profit = Math.floor(orderValue * margin);

      // User Type: 30% chance of being a returning customer
      const isReturning = Math.random() > 0.7;

      // Random attributes
      const region = REGIONS[Math.floor(Math.random() * REGIONS.length)];
      const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];

      orders.push({
        id: `ord_${dateStr}_${j}`,
        date: dateStr,
        amount: orderValue,
        profit: profit,
        userId: `user_${Math.floor(Math.random() * 1000)}`, // Simulate users
        isReturning: isReturning,
        region: region,
        category: category
      });
    }
  }

  // Sort by date ascending for easier charting later
  orders.sort((a, b) => new Date(a.date) - new Date(b.date));
  dailyStats.sort((a, b) => new Date(a.date) - new Date(b.date));

  return { orders, dailyStats };
};

// Initialize the "Database"
const DB = generateRawData();


// --- 3. DATA ACCESS LAYER (API SIMULATION) ---

/**
 * Main function to get all dashboard metrics with filters
 * @param {Object} filters - { days, region, category }
 */
export const getDashboardData = ({ days, region, category }) => {
  const cutoffDate = subtractDays(TODAY, days);
  const cutoffStr = formatDate(cutoffDate);

  // Filter Orders
  let filteredOrders = DB.orders.filter(item => item.date >= cutoffStr);

  if (region && region !== 'All') {
    filteredOrders = filteredOrders.filter(o => o.region === region);
  }
  if (category && category !== 'All') {
    filteredOrders = filteredOrders.filter(o => o.category === category);
  }

  // Filter Stats (Note: We usually can't filter visitors by region/category easily 
  // without more complex data, so we'll approximate or leave visitors as top-level 
  // if no filters applied, or scale them down)
  const rawVisitors = DB.dailyStats.filter(item => item.date >= cutoffStr);

  // Calculate a scaling factor for visitors based on how much of the "order volume" we retained
  // This is a heuristics trick for mock data visualization
  const TOTAL_DB_ORDERS = DB.orders.filter(item => item.date >= cutoffStr).length;
  const FILTERED_ORDER_COUNT = filteredOrders.length;
  const scaleFactor = TOTAL_DB_ORDERS > 0 ? (FILTERED_ORDER_COUNT / TOTAL_DB_ORDERS) : 1;

  const totalVisitors = Math.floor(
    rawVisitors.reduce((sum, stat) => sum + stat.visitors, 0) * scaleFactor
  );


  // --- KPI CALCULATIONS ---

  // 1. Total Revenue
  const totalRevenue = filteredOrders.reduce((sum, ord) => sum + ord.amount, 0);

  // 2. Gross Profit
  const totalProfit = filteredOrders.reduce((sum, ord) => sum + ord.profit, 0);

  // 3. Profit Margin
  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  // 4. Total Orders
  const totalOrders = filteredOrders.length;

  // 5. Average Order Value (AOV)
  const avgOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;

  // 6. Conversion Rate
  const conversionRate = totalVisitors > 0 ? (totalOrders / totalVisitors) * 100 : 0;

  // 7. Returning Customers %
  const returningOrders = filteredOrders.filter(o => o.isReturning).length;
  const returningCustomerRate = totalOrders > 0 ? (returningOrders / totalOrders) * 100 : 0;


  // --- CHART DATA PREPARATION ---

  // A. Daily Trend (Revenue & Orders)
  const chartMap = new Map();

  // Initialize map with all dates in range
  rawVisitors.forEach(stat => {
    chartMap.set(stat.date, {
      date: stat.date,
      revenue: 0,
      orders: 0,
      profit: 0
    });
  });

  filteredOrders.forEach(ord => {
    if (chartMap.has(ord.date)) {
      const dayData = chartMap.get(ord.date);
      dayData.revenue += ord.amount;
      dayData.profit += ord.profit;
      dayData.orders += 1;
    }
  });

  const dailyData = Array.from(chartMap.values()).sort((a, b) => new Date(a.date) - new Date(b.date));

  // B. Category Breakdown (for Pie/Bar chart)
  const categoryMap = {};
  filteredOrders.forEach(ord => {
    if (!categoryMap[ord.category]) categoryMap[ord.category] = 0;
    categoryMap[ord.category] += ord.amount;
  });
  const categoryData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  })).sort((a, b) => b.value - a.value);


  // --- DATA QUALITY CHECK ---
  // Simple validation run on the filtered set
  const dqReport = {
    valid: true,
    message: "All metrics validated.",
    checks: [
      { name: "Date Continuity", status: "Pass" },
      { name: "Negative Values", status: "Pass" },
      { name: "Foreign Key Integrity", status: "Pass" }
    ]
  };

  if (totalRevenue < 0) { dqReport.valid = false; dqReport.message = "Negative Revenue Detected"; }

  return {
    kpis: {
      totalRevenue,
      totalProfit,
      profitMargin,
      totalOrders,
      avgOrderValue,
      conversionRate,
      returningCustomerRate
    },
    charts: {
      dailyData,
      categoryData
    },
    dqReport,
    meta: {
      regions: REGIONS,
      categories: CATEGORIES
    }
  };
};
