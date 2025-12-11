import { useEffect, useState } from 'react';
import Layout from './components/Layout.jsx';
import MetaBar from './components/MetaBar.jsx';
import KpiCards from './components/KpiCards.jsx';
import SalesChart from './components/SalesChart.jsx';
import OrdersByDayChart from './components/OrdersByDayChart.jsx';
import InsightsPanel from './components/InsightsPanel.jsx';
import DailyTable from './components/DailyTable.jsx';

const LoadingState = () => (
  <div className="text-center text-slate-400 py-20">Loading latest metrics...</div>
);

const ErrorState = ({ message }) => (
  <div className="text-center text-rose-400 py-10">{message}</div>
);

function App() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const apiBase = import.meta.env.VITE_API_URL || '';

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch(`${apiBase}/api/metrics`);
        if (!res.ok) throw new Error('Unable to load restaurant data.');
        const data = await res.json();
        setMetrics(data);
      } catch (err) {
        setError(err.message || 'Unexpected error fetching metrics.');
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, [apiBase]);

  const recentWindow = metrics?.daily ? metrics.daily.slice(0, 7) : [];
  const latestDate = metrics?.daily?.[0]?.date;

  return (
    <Layout>
      {loading && <LoadingState />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && !error && metrics && (
        <div className="space-y-10">
          <MetaBar
            meta={metrics.meta}
            lastUpdated={latestDate}
            recordCount={metrics.daily?.length || 0}
          />

          <KpiCards summary={metrics.summary} weeklyComparison={metrics.weeklyComparison} />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <section className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
              <div className="flex flex-col gap-2 mb-6">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Revenue Pulse</p>
                <h2 className="text-2xl font-semibold text-white">Rolling Sales Trend</h2>
                <p className="text-sm text-slate-400">
                  Track total daily revenue to monitor promotions, weather shifts, and staffing needs.
                </p>
              </div>
              <SalesChart data={metrics.trends} />
            </section>

            <section className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col">
              <div className="mb-4">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Channel Mix</p>
                <h2 className="text-xl font-semibold text-white mt-2">Delivery vs Dine-in</h2>
                <p className="text-sm text-slate-400">
                  Ensure frontline teams are aligned to the order types dominating the business.
                </p>
              </div>
              <OrdersByDayChart data={metrics.ordersByDay} />
            </section>
          </div>

          <InsightsPanel insights={metrics.insights} daily={recentWindow} />

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <DailyTable data={metrics.daily} />
          </div>
        </div>
      )}
      {!loading && !error && !metrics && (
        <p className="text-center text-slate-400 py-10">No data available.</p>
      )}
    </Layout>
  );
}

export default App;
