import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const SalesChart = ({ data = [] }) => {
  if (!data.length) {
    return <p className="text-slate-500">Add sales rows to view the chart.</p>;
  }

  const formatted = [...data]
    .map((item) => ({
      ...item,
      label: new Date(item.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    }))
    .reverse();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={formatted}>
        <defs>
          <linearGradient id="revGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity={1} />
            <stop offset="100%" stopColor="#facc15" stopOpacity={0.2} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="label" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${value}`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#0f172a', border: 'none' }}
          labelStyle={{ color: '#e2e8f0' }}
        />
        <Line
          type="monotone"
          dataKey="totalSales"
          stroke="#facc15"
          strokeWidth={3}
          dot={false}
          fill="url(#revGradient)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;
