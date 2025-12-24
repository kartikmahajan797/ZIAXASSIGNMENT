import React, { useState, useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { getDashboardData } from './data/mockData';
import KPICard from './components/KPICard';
import { CheckCircle, AlertTriangle } from 'lucide-react';

// Formatters
const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
const formatNumber = (val) => new Intl.NumberFormat('en-IN').format(val);
const formatPercent = (val) => `${val.toFixed(1)}%`;
const formatShortDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Dashboard = () => {
    // State
    const [dateRange, setDateRange] = useState(30);
    const [selectedRegion, setSelectedRegion] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Fetch data
    const data = useMemo(() => getDashboardData({
        days: dateRange,
        region: selectedRegion,
        category: selectedCategory
    }), [dateRange, selectedRegion, selectedCategory]);

    const { kpis, charts, dqReport, meta } = data;

    return (
        <div className="dashboard-container">
            {/* HEADER */}
            <header className="dashboard-header">
                <div className="dashboard-title">
                    <h1>Executive Overview</h1>
                    <p>Business performance summary & actionable insights</p>
                </div>

                <div className="filters-container">
                    {/* Date Filter */}
                    <div className="filter-group">
                        <label>Time Period</label>
                        <select
                            value={dateRange}
                            onChange={(e) => setDateRange(Number(e.target.value))}
                            className="dashboard-select"
                        >
                            <option value={7}>Last 7 Days</option>
                            <option value={30}>Last 30 Days</option>
                            <option value={90}>Last 90 Days</option>
                        </select>
                    </div>

                    {/* Region Filter */}
                    <div className="filter-group">
                        <label>Region</label>
                        <select
                            value={selectedRegion}
                            onChange={(e) => setSelectedRegion(e.target.value)}
                            className="dashboard-select"
                        >
                            <option value="All">All Regions</option>
                            {meta.regions.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>

                    {/* Category Filter */}
                    <div className="filter-group">
                        <label>Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="dashboard-select"
                        >
                            <option value="All">All Categories</option>
                            {meta.categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
            </header>

            {/* KPI GRID */}
            <div className="kpi-grid">
                <KPICard
                    label="Total Revenue"
                    value={formatCurrency(kpis.totalRevenue)}
                    definition="Gross revenue from all completed orders."
                    subtext="Top-line growth"
                />
                <KPICard
                    label="Gross Profit"
                    value={formatCurrency(kpis.totalProfit)}
                    definition="Revenue minus Cost of Goods Sold (estimated)."
                    subtext="Bottom-line health"
                />
                <KPICard
                    label="Profit Margin"
                    value={formatPercent(kpis.profitMargin)}
                    definition="(Gross Profit / Total Revenue) * 100."
                    subtext="Efficiency metric"
                />
                <KPICard
                    label="Total Orders"
                    value={formatNumber(kpis.totalOrders)}
                    definition="Total count of successfully placed orders."
                    subtext="Volume"
                />
                <KPICard
                    label="Avg Order Value"
                    value={formatCurrency(kpis.avgOrderValue)}
                    definition="Average revenue per order."
                    subtext="Spend per txn"
                />
                <KPICard
                    label="Conversion Rate"
                    value={formatPercent(kpis.conversionRate)}
                    definition="Orders / Unique Visitors."
                    subtext="Funnel efficiency"
                />
                <KPICard
                    label="Returning Cust. %"
                    value={formatPercent(kpis.returningCustomerRate)}
                    definition="% of orders from repeat buyers."
                    subtext="Retention"
                />
            </div>

            {/* CHARTS GRID */}
            <div className="charts-grid">

                {/* REVENUE CHART */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Revenue & Profit Trend</h2>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <LineChart data={charts.dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" tickFormatter={formatShortDate} stroke="#94a3b8" tick={{ fontSize: 12 }} minTickGap={30} />
                                <YAxis tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`} stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <Tooltip formatter={(val) => formatCurrency(val)} labelFormatter={(label) => new Date(label).toDateString()} />
                                <Legend />
                                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#4f46e5" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                <Line type="monotone" dataKey="profit" name="Profit" stroke="#10b981" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ORDERS CHART */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Daily Orders Volume</h2>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={charts.dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" tickFormatter={formatShortDate} stroke="#94a3b8" tick={{ fontSize: 12 }} minTickGap={30} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <Tooltip labelFormatter={(label) => new Date(label).toDateString()} />
                                <Bar dataKey="orders" name="Orders" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* CATEGORY SALES CHART */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Sales by Category</h2>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={charts.categoryData} margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                                <XAxis type="number" tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`} stroke="#94a3b8" hide />
                                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} interval={0} />
                                <Tooltip formatter={(val) => formatCurrency(val)} cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="value" name="Revenue" radius={[0, 4, 4, 0]}>
                                    {charts.categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* DATA QUALITY PANEL */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Data Health & Validation</h2>
                    </div>
                    <div className="dq-panel">
                        <div className={`dq-status ${dqReport.valid ? 'success' : 'error'}`}>
                            {dqReport.valid ? <CheckCircle size={24} color="#10b981" /> : <AlertTriangle size={24} color="#ef4444" />}
                            <span className="dq-message">{dqReport.message}</span>
                        </div>
                        <ul className="dq-list">
                            {dqReport.checks.map((check, idx) => (
                                <li key={idx} className="dq-item">
                                    <span className="dq-name">{check.name}</span>
                                    <span className="dq-badge">{check.status}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="dq-note">
                            * Metrics are validated against internal constraints.
                            Revenue checksum matches order sum.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
