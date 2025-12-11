const MetaBar = ({ meta, lastUpdated, recordCount }) => {
  const isSample = meta?.source === 'sample';
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Data Freshness</p>
        <p className="text-lg font-semibold text-white">
          {lastUpdated ? new Date(lastUpdated).toLocaleDateString() : 'Awaiting first entry'}
        </p>
        <p className="text-slate-400 text-sm">
          {recordCount} synced days · {isSample ? 'Demo dataset' : 'Live restaurant sheet'}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-2xl ${
            isSample
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
              : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
          }`}
        >
          {isSample ? 'Sample Data Active' : 'Live Data Connected'}
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-2xl bg-slate-900/60 border border-white/10 text-slate-200">
          API Endpoint · /api/metrics
        </span>
      </div>
    </div>
  );
};

export default MetaBar;
