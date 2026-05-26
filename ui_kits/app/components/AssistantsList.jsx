// AssistantsList — Strategy List rail
// Maps to "assistant/list rail" role. Displays the Strategy tab list of symphonies.
const AssistantsListStyles = {
  wrapper: { background: 'var(--color-bg)', paddingBottom: '16px' },
  header: { padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-on-bg)', letterSpacing: '-0.03em' },
  pnlHeader: { display: 'flex', gap: '24px', padding: '0 16px 16px' },
  pnlBlock: {},
  pnlLabel: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' },
  pnlVal: (positive) => ({ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: positive ? 'var(--color-success)' : 'var(--color-error)', fontVariantNumeric: 'tabular-nums' }),
  list: { display: 'flex', flexDirection: 'column', gap: '2px', padding: '0 16px' },
};

const STRATEGIES_LIST = [
  { name: 'Safe Dips/Rips I 10 Jan 2011 (Invest Copy)', dotColor: 'var(--color-success)', netDeposit: '$10,000.00', todayPnl: '+$3.11', currentValue: '$14,260.46' },
  { name: 'Buy the Dips Else Not Boring v1.2 (Invest Copy)', dotColor: 'var(--series-3)', netDeposit: '$10,000.00', todayPnl: '+$42.72', currentValue: '$12,568.56' },
  { name: 'Blend: Regime Switching (Invest Copy)', dotColor: 'var(--color-error)', netDeposit: '$10,000.00', todayPnl: '+$33.71', currentValue: '$15,011.53' },
  { name: 'Volatility Index Black Swan Catcher W/TINA', dotColor: 'var(--color-primary)', netDeposit: '$10,000.00', todayPnl: '+$55.75', currentValue: '$13,214.42' },
  { name: 'The Sandy Dragon', dotColor: 'var(--series-7)', netDeposit: '$10,000.00', todayPnl: '+$15.69', currentValue: '$14,074.46' },
  { name: 'QLD For The Long Term (62% APY 38.7% DD)', dotColor: 'var(--series-6)', netDeposit: '$10,000.00', todayPnl: '+$104.97', currentValue: '$19,342.48' },
];

function AssistantsList({ isPrivate }) {
  return (
    <div style={AssistantsListStyles.wrapper}>
      <div style={AssistantsListStyles.header}>
        <div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Strategy(s) Value</div>
          <div style={AssistantsListStyles.title}>{isPrivate ? '••••••••' : '$384,634.59'}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Daily P&L</div>
          <div style={AssistantsListStyles.pnlVal(true)}>{isPrivate ? '••••' : '+$1,984.71'}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-success)' }}>{isPrivate ? '•••' : '(+0.52%)'}</div>
        </div>
      </div>
      <div style={AssistantsListStyles.list}>
        {STRATEGIES_LIST.map((s, i) => (
          <StrategyCard key={i} {...s} isPrivate={isPrivate} />
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { AssistantsList });
