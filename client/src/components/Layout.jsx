const Layout = ({ children }) => (
  <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 opacity-50">
      <div className="absolute top-[-8rem] left-[-4rem] w-96 h-96 bg-amber-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-[-6rem] w-[28rem] h-[28rem] bg-cyan-500/20 blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,.6),_transparent_70%)]" />
    </div>

    <header className="relative border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-300">CodeBolt</p>
              <h1 className="text-3xl font-semibold text-white mt-2">
                Restaurant Intelligence Control Tower
              </h1>
              <p className="text-slate-400 max-w-xl">
                Enterprise-grade visibility across revenue, guests, and channel performance—fed
                directly from your operators' daily Google Sheets update.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-right">
              <p className="text-xs uppercase tracking-widest text-slate-400">Plan</p>
              <p className="text-lg font-semibold text-white">Automated Restaurant Dashboard</p>
              <p className="text-slate-400 text-sm">$99 onboarding · $29 monthly</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-400 uppercase tracking-[0.3em]">
            <p>Revenue</p>
            <p>Orders</p>
            <p>Guests</p>
            <p>Channel Mix</p>
          </div>
        </div>
      </div>
    </header>
    <main className="relative max-w-6xl mx-auto px-6 py-10">{children}</main>
  </div>
);

export default Layout;
