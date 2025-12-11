import express from 'express';
import getSheetsClient from '../config/sheetsClient.js';

const router = express.Router();

const parseRow = (row) => {
  const [
    date,
    totalSales,
    totalOrders,
    newCustomers,
    repeatCustomers,
    deliveryOrders,
    dineInOrders,
    topItem,
    notes,
  ] = row;

  return {
    date,
    totalSales: Number(totalSales) || 0,
    totalOrders: Number(totalOrders) || 0,
    newCustomers: Number(newCustomers) || 0,
    repeatCustomers: Number(repeatCustomers) || 0,
    deliveryOrders: Number(deliveryOrders) || 0,
    dineInOrders: Number(dineInOrders) || 0,
    topItem: topItem || '',
    notes: notes || '',
  };
};

const computeWeeklyTotals = (data, startIndex) =>
  data
    .slice(startIndex, startIndex + 7)
    .reduce(
      (acc, day) => ({
        revenue: acc.revenue + day.totalSales,
        orders: acc.orders + day.totalOrders,
      }),
      { revenue: 0, orders: 0 },
    );

const buildInsights = (data) => {
  if (!data.length) {
    return { busiestDay: null, topPerformer: null };
  }

  const busiestDay = data.reduce(
    (prev, current) =>
      current.totalSales > prev.totalSales ? current : prev,
  );

  const topPerformer = data.reduce(
    (prev, current) =>
      current.totalOrders > prev.totalOrders ? current : prev,
  );

  return {
    busiestDay: {
      date: busiestDay.date,
      sales: busiestDay.totalSales,
      topItem: busiestDay.topItem,
    },
    topPerformer: {
      date: topPerformer.date,
      orders: topPerformer.totalOrders,
    },
  };
};

const computeMetrics = (data) => {
  if (!data.length) {
    return {
      summary: {
        totalRevenue: 0,
        totalOrders: 0,
        averageOrderValue: 0,
        newCustomerRatio: 0,
      },
      insights: buildInsights([]),
      trends: [],
      ordersByDay: [],
      weeklyComparison: {
        currentWeek: { revenue: 0, orders: 0 },
        previousWeek: { revenue: 0, orders: 0 },
      },
      daily: [],
    };
  }

  const totalRevenue = data.reduce((sum, day) => sum + day.totalSales, 0);
  const totalOrders = data.reduce((sum, day) => sum + day.totalOrders, 0);
  const totalNewCustomers = data.reduce(
    (sum, day) => sum + day.newCustomers,
    0,
  );
  const totalCustomers = data.reduce(
    (sum, day) => sum + day.newCustomers + day.repeatCustomers,
    0,
  );

  const averageOrderValue = totalOrders ? totalRevenue / totalOrders : 0;
  const newCustomerRatio = totalCustomers
    ? (totalNewCustomers / totalCustomers) * 100
    : 0;

  const weeklyComparison = {
    currentWeek: computeWeeklyTotals(data, 0),
    previousWeek: computeWeeklyTotals(data, 7),
  };

  return {
    summary: {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      newCustomerRatio,
    },
    insights: buildInsights(data),
    trends: data.map(({ date, totalSales }) => ({ date, totalSales })),
    ordersByDay: data.map(({ date, deliveryOrders, dineInOrders }) => ({
      date,
      deliveryOrders,
      dineInOrders,
    })),
    weeklyComparison,
    daily: data,
  };
};

router.get('/', async (_req, res) => {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    if (!spreadsheetId) {
      throw new Error('Missing GOOGLE_SHEETS_ID environment variable');
    }

    const sheets = getSheetsClient();
    const { data } = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'DailyData!A2:I',
    });

    const rows = data.values || [];
    const parsedRows = rows.map(parseRow).filter((row) => row.date);

    // Sort newest first for quick weekly comparison calculations / charts.
    parsedRows.sort((a, b) => new Date(b.date) - new Date(a.date));

    const metrics = computeMetrics(parsedRows);
    res.json({ ...metrics, meta: { source: 'sheets' } });
  } catch (error) {
    console.error('Metrics error:', error.message);
    res.status(500).json({ message: 'Failed to load metrics from Google Sheets' });
  }
});

export default router;
