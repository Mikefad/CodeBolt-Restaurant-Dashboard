const headers = [
  'Date',
  'Revenue',
  'Orders',
  'New Customers',
  'Repeat Customers',
  'Delivery',
  'Dine-in',
  'Top Item',
  'Notes',
];

const DailyTable = ({ data = [] }) => (
  <div className="space-y-4 overflow-auto">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Daily Breakdown</p>
        <h2 className="text-xl font-semibold text-white">Raw Operator Entries</h2>
      </div>
      <p className="text-xs text-slate-500">Synced from Google Sheets</p>
    </div>
    {data.length ? (
      <table className="min-w-full text-sm border-collapse">
        <thead className="text-left text-slate-400 border-b border-white/10">
          <tr>
            {headers.map((header) => (
              <th key={header} className="py-3 pr-4 font-medium uppercase tracking-wide text-xs">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-100">
          {data.map((row) => (
            <tr key={row.date} className="hover:bg-white/5 transition-colors">
              <td className="py-3 pr-4 whitespace-nowrap text-slate-300">{row.date}</td>
              <td className="py-3 pr-4">${row.totalSales.toFixed(2)}</td>
              <td className="py-3 pr-4">{row.totalOrders}</td>
              <td className="py-3 pr-4">{row.newCustomers}</td>
              <td className="py-3 pr-4">{row.repeatCustomers}</td>
              <td className="py-3 pr-4">{row.deliveryOrders}</td>
              <td className="py-3 pr-4">{row.dineInOrders}</td>
              <td className="py-3 pr-4">{row.topItem}</td>
              <td className="py-3 pr-4 max-w-xs text-slate-400">
                {row.notes || <span className="text-slate-600">—</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p className="text-slate-500">Start logging sales to populate this table.</p>
    )}
  </div>
);

export default DailyTable;
