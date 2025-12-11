const ProgressBar = ({ label, value, accent }) => {
  const safeValue = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span>
        <span>{safeValue.toFixed(0)}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full">
        <div className={`h-2 rounded-full ${accent}`} style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
};

const InsightsPanel = ({ insights, daily }) => {
  if (!daily?.length) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-slate-400">
        Add daily sales rows to unlock insights.
      </div>
    );
  }

  const aggregates = daily.reduce(
    (acc, day) => ({
      newCustomers: acc.newCustomers + day.newCustomers,
      repeatCustomers: acc.repeatCustomers + day.repeatCustomers,
      deliveryOrders: acc.deliveryOrders + day.deliveryOrders,
      dineInOrders: acc.dineInOrders + day.dineInOrders,
    }),
    { newCustomers: 0, repeatCustomers: 0, deliveryOrders: 0, dineInOrders: 0 },
  );

  const totalCustomers = aggregates.newCustomers + aggregates.repeatCustomers || 1;
  const totalOrders = aggregates.deliveryOrders + aggregates.dineInOrders || 1;

  const recentNotes = daily.filter((day) => day.notes).slice(0, 3);

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Actionable Intelligence</p>
          <h2 className="text-2xl font-semibold text-white mt-2">Operator Signals</h2>
          <p className="text-sm text-slate-400">
            Auto-calculated from the latest week of performance so managers know where to focus.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900/60 border border-white/10 text-xs uppercase tracking-[0.3em] text-slate-300">
          Live Pulse
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {insights?.busiestDay ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-amber-500/10 to-transparent p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Busiest Day</p>
              <p className="text-2xl font-semibold text-white mt-2">{insights.busiestDay.date}</p>
              <p className="text-amber-200 text-lg">
                ${insights.busiestDay.sales.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <p className="text-sm text-slate-400">
                Top menu item: {insights.busiestDay.topItem || 'Not captured'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-transparent p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-sky-200">Highest Order Volume</p>
              <p className="text-2xl font-semibold text-white mt-2">{insights.topPerformer.date}</p>
              <p className="text-sky-200 text-lg">{insights.topPerformer.orders} orders</p>
              <p className="text-sm text-slate-400">Monitor staffing levels on similar days.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Guest Mix</p>
                <ProgressBar
                  label="New Guests"
                  value={(aggregates.newCustomers / totalCustomers) * 100}
                  accent="bg-fuchsia-400"
                />
                <ProgressBar
                  label="Repeat Guests"
                  value={(aggregates.repeatCustomers / totalCustomers) * 100}
                  accent="bg-cyan-400"
                />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Channel Mix</p>
                <ProgressBar
                  label="Delivery"
                  value={(aggregates.deliveryOrders / totalOrders) * 100}
                  accent="bg-sky-400"
                />
                <ProgressBar
                  label="Dine-in"
                  value={(aggregates.dineInOrders / totalOrders) * 100}
                  accent="bg-emerald-400"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">Operator Notes</p>
              {recentNotes.length ? (
                <ul className="space-y-2 text-sm text-slate-300">
                  {recentNotes.map((note) => (
                    <li key={note.date} className="border border-white/5 rounded-xl px-3 py-2 bg-white/5">
                      <p className="text-slate-400 text-[11px] uppercase tracking-[0.3em]">
                        {note.date}
                      </p>
                      <p className="mt-1">{note.notes}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 text-sm">No qualitative notes logged recently.</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-slate-400">Add daily inputs to unlock busiest day analytics.</p>
      )}
    </div>
  );
};

export default InsightsPanel;
