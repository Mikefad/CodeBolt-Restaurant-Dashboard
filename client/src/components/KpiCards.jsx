const numberFormatter = new Intl.NumberFormat('en-US');
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const diffLabel = (current, previous) => {
  if (!previous) return { label: 'Baseline week', positive: true };
  const delta = current - previous;
  const pct = previous ? Math.abs((delta / previous) * 100).toFixed(1) : '0.0';
  return {
    label: `${delta >= 0 ? '+' : '-'}${pct}% vs last week`,
    positive: delta >= 0,
  };
};

const accentMap = {
  revenue: 'from-amber-400/20 to-amber-500/10 text-amber-200',
  orders: 'from-sky-400/20 to-sky-500/10 text-sky-200',
  aov: 'from-emerald-400/20 to-emerald-500/10 text-emerald-200',
  newCustomer: 'from-fuchsia-400/20 to-fuchsia-500/10 text-fuchsia-200',
};

const KpiCards = ({ summary, weeklyComparison }) => {
  if (!summary) return null;

  const cards = [
    {
      id: 'revenue',
      label: 'Total Revenue',
      description: 'Captured from Google Sheets',
      value: currencyFormatter.format(summary.totalRevenue),
      delta: diffLabel(
        weeklyComparison?.currentWeek?.revenue || 0,
        weeklyComparison?.previousWeek?.revenue || 0,
      ),
    },
    {
      id: 'orders',
      label: 'Orders Processed',
      description: 'Lifetime guest checks',
      value: numberFormatter.format(summary.totalOrders),
      delta: diffLabel(
        weeklyComparison?.currentWeek?.orders || 0,
        weeklyComparison?.previousWeek?.orders || 0,
      ),
    },
    {
      id: 'aov',
      label: 'Average Order Value',
      description: 'Total revenue / orders',
      value: currencyFormatter.format(summary.averageOrderValue || 0),
      delta: diffLabel(
        weeklyComparison?.currentWeek?.revenue || 0,
        weeklyComparison?.previousWeek?.revenue || 0,
      ),
    },
    {
      id: 'newCustomer',
      label: 'New Guest Ratio',
      description: 'Share of new vs repeat',
      value: `${summary.newCustomerRatio?.toFixed(1) || 0}%`,
      delta: diffLabel(
        weeklyComparison?.currentWeek?.orders || 0,
        weeklyComparison?.previousWeek?.orders || 0,
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card) => (
        <div
          key={card.id}
          className="relative border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl p-5 shadow-2xl shadow-black/30 overflow-hidden"
        >
          <div
            className={`absolute inset-x-5 top-5 h-14 rounded-2xl bg-gradient-to-r ${accentMap[card.id]} opacity-90 blur-3xl`}
          />
          <div className="relative flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
              {card.label}
            </div>
            <div className="text-4xl font-semibold text-white leading-tight">{card.value}</div>
            <p className="text-sm text-slate-400">{card.description}</p>
            <span
              className={`inline-flex w-fit items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                card.delta.positive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {card.delta.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KpiCards;



