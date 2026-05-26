// PortfolioHeader — Source: DashboardScreen.kt pattern
// Account number (mono), portfolio value (display serif), P&L (mono success/error)
const PortfolioHeaderStyles = {
  wrapper: { padding: '20px 16px 16px' },
  accountRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' },
  menuIcon: { fontSize: '18px', color: 'var(--color-on-bg)', cursor: 'pointer', marginRight: '4px' },
  accountNumber: { fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' },
  accountType: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-muted)' },
  portfolioValue: { fontFamily: 'var(--font-display)', fontSize: '2.25rem', fontWeight: 700, color: 'var(--color-on-bg)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '6px' },
  pnl: (positive) => ({ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600, color: positive ? 'var(--color-success)' : 'var(--color-error)', fontVariantNumeric: 'tabular-nums' }),
};

function PortfolioHeader({ accountNumber, accountType, totalValue, pnlAmount, pnlPercent, isPrivate }) {
  const positive = !pnlAmount.startsWith('-');
  const mask = (val) => isPrivate
    ? <span style={{ background: 'var(--privacy-mask-bg)', borderRadius: '6px', color: 'transparent', padding: '2px 10px' }}>{val}</span>
    : val;

  return (
    <div style={PortfolioHeaderStyles.wrapper}>
      <div style={PortfolioHeaderStyles.accountRow}>
        <span style={PortfolioHeaderStyles.menuIcon}>☰</span>
        <span style={PortfolioHeaderStyles.accountNumber}>{accountNumber}</span>
        <span style={PortfolioHeaderStyles.accountType}>{accountType}</span>
      </div>
      <div style={PortfolioHeaderStyles.portfolioValue}>{mask(totalValue)}</div>
      <div style={PortfolioHeaderStyles.pnl(positive)}>{mask(`${pnlAmount} (${pnlPercent})`)}</div>
    </div>
  );
}

Object.assign(window, { PortfolioHeader });
