// App — ComposerAlgo Dashboard UI Kit
// Composes: PortfolioHeader, GlassmorphismCard, StrategyCard, HoldingRow, BottomNav
const AppStyles = {
  shell: { background: 'var(--color-bg)', minHeight: '100vh', color: 'var(--color-on-bg)', fontFamily: 'var(--font-body)', paddingBottom: '80px' },
  tabToggle: { display: 'flex', gap: '2px', margin: '16px 16px 0', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '4px' },
  toggleBtn: (active) => ({ flex: 1, padding: '8px 0', borderRadius: '16px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: active ? 600 : 400, background: active ? 'var(--color-primary)' : 'transparent', color: active ? 'var(--color-on-primary)' : 'var(--color-on-surface-muted)', transition: 'all 0.15s' }),
  chips: { display: 'flex', gap: '4px', padding: '12px 16px 0', overflowX: 'auto' },
  chip: (active) => ({ flexShrink: 0, padding: '6px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: active ? 600 : 400, background: active ? 'var(--color-primary)' : 'transparent', color: active ? 'var(--color-on-primary)' : 'var(--color-on-surface-muted)' }),
  chart: { margin: '12px 16px', height: '180px', background: 'var(--color-surface-variant)', borderRadius: '12px', overflow: 'hidden', position: 'relative' },
  statsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1px', margin: '0 16px 16px', background: 'var(--card-border)', borderRadius: '12px', overflow: 'hidden' },
  statCell: { background: 'var(--color-surface)', padding: '12px 14px' },
  statLabel: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' },
  statVal: (color) => ({ fontFamily: "var(--font-mono)", fontSize: '0.9375rem', fontWeight: 600, color: color || 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' }),
  sectionLabel: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 500, color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 16px 8px' },
  cardsStack: { display: 'flex', flexDirection: 'column', gap: '2px', padding: '0 16px' },
  privacyToggle: { display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 16px 12px', cursor: 'pointer' },
  eyeIcon: { width: '14px', height: '14px', color: 'var(--color-on-surface-muted)', flexShrink: 0 },
  privacyLabel: { fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--color-on-surface-muted)' },
  toggle: (on) => ({ width: '36px', height: '20px', borderRadius: '10px', background: on ? 'var(--color-primary)' : 'var(--color-midnight-400)', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }),
  toggleKnob: (on) => ({ position: 'absolute', top: '2px', left: on ? '18px' : '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-ivory-50)', transition: 'left 0.2s' }),
};

const TIME_RANGES = ['1W','1M','3M','6M','1Y','ALL'];

const STRATEGIES = [
  { name: 'Safe Dips/Rips I 10 Jan 2011 (Invest Copy)', dotColor: 'var(--color-success)', netDeposit: '$10,000.00', todayPnl: '+$3.11', currentValue: '$14,260.46' },
  { name: 'Buy the Dips Else Not Boring v1.2 (Invest Copy)', dotColor: 'var(--series-3)', netDeposit: '$10,000.00', todayPnl: '+$42.72', currentValue: '$12,568.56' },
  { name: 'Volatility Index Black Swan Catcher W/TINA', dotColor: 'var(--color-primary)', netDeposit: '$10,000.00', todayPnl: '+$55.75', currentValue: '$13,214.42' },
  { name: 'The Sandy Dragon', dotColor: 'var(--series-7)', netDeposit: '$10,000.00', todayPnl: '+$15.69', currentValue: '$14,074.46' },
  { name: 'QLD For The Long Term (62% APY 38.7% DD)', dotColor: 'var(--series-6)', netDeposit: '$10,000.00', todayPnl: '+$104.97', currentValue: '$19,342.48' },
];

function MiniChart() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 380 180" preserveAspectRatio="none">
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--chart-area-hi)"/>
          <stop offset="100%" stopColor="var(--chart-area-lo)"/>
        </linearGradient>
      </defs>
      <path d="M0,140 L40,130 L80,145 L100,110 L130,120 L160,90 L190,100 L220,75 L250,85 L280,50 L310,30 L340,20 L380,8 L380,180 L0,180Z" fill="url(#grad)"/>
      <path d="M0,140 L40,130 L80,145 L100,110 L130,120 L160,90 L190,100 L220,75 L250,85 L280,50 L310,30 L340,20 L380,8" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="380" cy="8" r="5" fill="var(--color-primary)"/>
    </svg>
  );
}

function App() {
  const [tab, setTab] = React.useState('dashboard');
  const [viewMode, setViewMode] = React.useState('account');
  const [timeRange, setTimeRange] = React.useState('1M');
  const [isPrivate, setIsPrivate] = React.useState(false);

  return (
    <div style={AppStyles.shell}>
      {/* Header */}
      <PortfolioHeader
        accountNumber="875648905"
        accountType="Individual"
        totalValue="$418,610.89"
        pnlAmount="+$12,958.55"
        pnlPercent="+3.19%"
        isPrivate={isPrivate}
      />

      {/* Privacy toggle */}
      <div style={AppStyles.privacyToggle} onClick={() => setIsPrivate(p => !p)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={AppStyles.eyeIcon}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
        <span style={AppStyles.privacyLabel}>{isPrivate ? 'Values hidden' : 'Values visible'}</span>
        <div style={AppStyles.toggle(isPrivate)}>
          <div style={AppStyles.toggleKnob(isPrivate)}></div>
        </div>
      </div>

      {/* Account / Strategies toggle */}
      <div style={AppStyles.tabToggle}>
        <button style={AppStyles.toggleBtn(viewMode==='account')} onClick={() => setViewMode('account')}>Account P&L</button>
        <button style={AppStyles.toggleBtn(viewMode==='strategies')} onClick={() => setViewMode('strategies')}>Strategies</button>
      </div>

      {/* Time range chips */}
      <div style={AppStyles.chips}>
        {TIME_RANGES.map(r => (
          <button key={r} style={AppStyles.chip(timeRange===r)} onClick={() => setTimeRange(r)}>{r}</button>
        ))}
      </div>

      {/* Chart */}
      <div style={AppStyles.chart}><MiniChart /></div>

      {/* Stats row */}
      <div style={AppStyles.statsRow}>
        <div style={AppStyles.statCell}>
          <div style={AppStyles.statLabel}>Portfolio Value</div>
          <div style={AppStyles.statVal()}>{isPrivate ? '••••••' : '$418,610.89'}</div>
        </div>
        <div style={AppStyles.statCell}>
          <div style={AppStyles.statLabel}>Today's $</div>
          <div style={AppStyles.statVal('var(--color-success)')}>{isPrivate ? '••••' : '+$2,057.71'}</div>
        </div>
        <div style={AppStyles.statCell}>
          <div style={AppStyles.statLabel}>Today's %</div>
          <div style={AppStyles.statVal('var(--color-success)')}>{isPrivate ? '•••' : '+0.00%'}</div>
        </div>
      </div>

      {/* Strategy cards */}
      <div style={AppStyles.sectionLabel}>Symphonies</div>
      <div style={AppStyles.cardsStack}>
        {STRATEGIES.map((s, i) => (
          <StrategyCard key={i} {...s} isPrivate={isPrivate} />
        ))}
      </div>

      <BottomNav activeTab={tab} onTabChange={setTab} />
    </div>
  );
}

Object.assign(window, { App });
