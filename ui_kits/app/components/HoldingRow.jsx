// HoldingRow — Source: HoldingsScreen.kt pattern
const HoldingRowStyles = {
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: 'var(--card-bg)', border: '1px solid var(--color-border)', borderRadius: '12px' },
  left: {},
  ticker: { fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: 'var(--color-on-bg)' },
  name: { fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-on-surface-muted)', marginTop: '2px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  right: { textAlign: 'right' },
  value: { fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' },
  alloc: { fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-on-surface-muted)', fontVariantNumeric: 'tabular-nums' },
};

function HoldingRow({ ticker, name, value, allocation, change, isPrivate }) {
  const mask = (v) => isPrivate
    ? <span style={{ background: 'var(--privacy-mask-bg)', borderRadius: '4px', color: 'transparent', padding: '0 8px' }}>{v}</span>
    : v;

  return (
    <div style={HoldingRowStyles.row}>
      <div style={HoldingRowStyles.left}>
        <div style={HoldingRowStyles.ticker}>{ticker}</div>
        <div style={HoldingRowStyles.name}>{name}</div>
      </div>
      <div style={HoldingRowStyles.right}>
        <div style={HoldingRowStyles.value}>{mask(value)}</div>
        <div style={HoldingRowStyles.alloc}>{mask(allocation)}</div>
      </div>
    </div>
  );
}

Object.assign(window, { HoldingRow });
