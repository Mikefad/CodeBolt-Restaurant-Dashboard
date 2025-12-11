import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const OrdersByDayChart = ({ data = [] }) => {
  if (!data.length) {
    return <p className="text-slate-500">Waiting on order channel data.</p>;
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
      <BarChart data={formatted}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="label" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
        <Legend />
        <Bar dataKey="deliveryOrders" stackId="a" fill="#38bdf8" name="Delivery" />
        <Bar dataKey="dineInOrders" stackId="a" fill="#a855f7" name="Dine-in" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OrdersByDayChart;
