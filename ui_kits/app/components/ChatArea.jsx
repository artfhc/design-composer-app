// ChatArea — Portfolio Dashboard main area
// Maps to "chat area" role. The scrollable main content area of the Dashboard.
const ChatAreaStyles = {
  area: { background: 'var(--color-bg)', flex: 1, overflowY: 'auto', paddingBottom: '16px' },
  tabToggle: { display: 'flex', gap: '2px', margin: '16px 16px 0', background: 'var(--card-bg)', border: '1px solid var(--color-border)', borderRadius: '20px', padding: '4px' },
  toggleBtn: (active) => ({ flex: 1, padding: '8px 0', borderRadius: '16px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: active ? 600 : 400, background: active ? 'var(--color-primary)' : 'transparent', color: active ? 'var(--color-bg)' : 'var(--color-on-surface-muted)' }),
  chips: { display: 'flex', gap: '4px', padding: '12px 16px 0', overflowX: 'auto' },
  chip: (active) => ({ flexShrink: 0, padding: '6px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: active ? 600 : 400, background: active ? 'var(--color-primary)' : 'transparent', color: active ? 'var(--color-bg)' : 'var(--color-on-surface-muted)' }),
  chart: { margin: '12px 16px', height: '180px', background: 'var(--color-surface-variant)', borderRadius: '12px', overflow: 'hidden' },
  statsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1px', margin: '0 16px 16px', background: 'var(--color-border)', borderRadius: '12px', overflow: 'hidden' },
  statCell: { background: 'var(--color-surface)', padding: '12px 14px' },
  statLabel: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' },
  statVal: (color) => ({ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', fontWeight: 600, color: color || 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' }),
};

function AreaChart() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 380 180" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chatAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--chart-area-hi)"/>
          <stop offset="100%" stopColor="var(--chart-area-lo)"/>
        </linearGradient>
      </defs>
      <path d="M0,140 L40,130 L80,145 L100,110 L130,120 L160,90 L190,100 L220,75 L250,85 L280,50 L310,30 L340,20 L380,8 L380,180 L0,180Z" fill="url(#chatAreaGrad)"/>
      <path d="M0,140 L40,130 L80,145 L100,110 L130,120 L160,90 L190,100 L220,75 L250,85 L280,50 L310,30 L340,20 L380,8" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="380" cy="8" r="5" fill="var(--color-primary)"/>
    </svg>
  );
}

function ChatArea({ viewMode, setViewMode, timeRange, setTimeRange, isPrivate }) {
  const TIME_RANGES = ['1W','1M','3M','6M','1Y','ALL'];
  const mask = (v) => isPrivate ? '••••••' : v;

  return (
    <div style={ChatAreaStyles.area}>
      <div style={ChatAreaStyles.tabToggle}>
        <button style={ChatAreaStyles.toggleBtn(viewMode==='account')} onClick={() => setViewMode('account')}>Account P&L</button>
        <button style={ChatAreaStyles.toggleBtn(viewMode==='strategies')} onClick={() => setViewMode('strategies')}>Strategies</button>
      </div>
      <div style={ChatAreaStyles.chips}>
        {TIME_RANGES.map(r => (
          <button key={r} style={ChatAreaStyles.chip(timeRange===r)} onClick={() => setTimeRange(r)}>{r}</button>
        ))}
      </div>
      <div style={ChatAreaStyles.chart}><AreaChart /></div>
      <div style={ChatAreaStyles.statsRow}>
        <div style={ChatAreaStyles.statCell}><div style={ChatAreaStyles.statLabel}>Portfolio Value</div><div style={ChatAreaStyles.statVal()}>{mask('$418,610.89')}</div></div>
        <div style={ChatAreaStyles.statCell}><div style={ChatAreaStyles.statLabel}>Today's $</div><div style={ChatAreaStyles.statVal('var(--color-success)')}>{mask('+$2,057.71')}</div></div>
        <div style={ChatAreaStyles.statCell}><div style={ChatAreaStyles.statLabel}>Today's %</div><div style={ChatAreaStyles.statVal('var(--color-success)')}>{mask('+0.00%')}</div></div>
      </div>
    </div>
  );
}

Object.assign(window, { ChatArea });
