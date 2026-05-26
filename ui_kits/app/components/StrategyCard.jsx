// StrategyCard — wraps GlassmorphismCard, Source: StrategyScreen.kt pattern
const StrategyCardStyles = {
  card: { padding: '14px 16px' },
  header: { display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '12px' },
  dot: (color) => ({ width: '8px', height: '8px', borderRadius: '50%', background: color, flexShrink: 0, marginTop: '5px' }),
  name: { fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-on-surface)', letterSpacing: '-0.01em', lineHeight: 1.35 },
  meta: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' },
  metaLabel: { fontFamily: 'var(--font-body)', fontSize: '0.625rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' },
  metaVal: (color) => ({ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 600, color: color || 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' }),
};

function StrategyCard({ name, dotColor, netDeposit, todayPnl, currentValue, isPrivate }) {
  const mask = (v) => isPrivate
    ? <span style={{ background: 'var(--privacy-mask-bg)', borderRadius: '4px', color: 'transparent', padding: '0 6px' }}>{v}</span>
    : v;
  const positiveToday = !todayPnl.startsWith('-');

  return (
    <GlassmorphismCard>
      <div style={StrategyCardStyles.card}>
        <div style={StrategyCardStyles.header}>
          <div style={StrategyCardStyles.dot(dotColor || 'var(--color-primary)')}></div>
          <div style={StrategyCardStyles.name}>{name}</div>
        </div>
        <div style={StrategyCardStyles.meta}>
          <div>
            <div style={StrategyCardStyles.metaLabel}>Net Deposit</div>
            <div style={StrategyCardStyles.metaVal('var(--color-ivory-300)')}>{mask(netDeposit)}</div>
          </div>
          <div>
            <div style={StrategyCardStyles.metaLabel}>Today</div>
            <div style={StrategyCardStyles.metaVal(positiveToday ? 'var(--color-success)' : 'var(--color-error)')}>{mask(todayPnl)}</div>
          </div>
          <div>
            <div style={StrategyCardStyles.metaLabel}>Current</div>
            <div style={StrategyCardStyles.metaVal()}>{mask(currentValue)}</div>
          </div>
        </div>
      </div>
    </GlassmorphismCard>
  );
}

Object.assign(window, { StrategyCard });
