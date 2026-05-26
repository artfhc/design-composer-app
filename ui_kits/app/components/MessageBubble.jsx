// MessageBubble — Strategy Card / Holding Row detail bubble
// Maps to "message bubble/comment" role. Detailed strategy or holding data card.
const MessageBubbleStyles = {
  bubble: { background: 'var(--card-bg)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '16px', marginBottom: '8px', backdropFilter: 'blur(12px)' },
  header: { display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' },
  dot: (color) => ({ width: '8px', height: '8px', borderRadius: '50%', background: color, flexShrink: 0, marginTop: '5px' }),
  name: { fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-on-surface)', lineHeight: 1.35, letterSpacing: '-0.01em' },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '8px' },
  statLabel: { fontFamily: 'var(--font-body)', fontSize: '0.625rem', color: 'var(--color-on-surface-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' },
  statVal: (color) => ({ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 600, color: color || 'var(--color-on-bg)', fontVariantNumeric: 'tabular-nums' }),
  timestamp: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--color-on-surface-muted)', textAlign: 'right', marginTop: '8px' },
};

function MessageBubble({ name, dotColor, netDeposit, todayPnl, currentValue, timestamp, isPrivate }) {
  const mask = (v) => isPrivate ? <span style={{ background: 'var(--privacy-mask-bg)', borderRadius: '4px', color: 'transparent', padding: '0 6px' }}>{v}</span> : v;
  const positive = todayPnl && !todayPnl.startsWith('-');

  return (
    <div style={MessageBubbleStyles.bubble}>
      <div style={MessageBubbleStyles.header}>
        {dotColor && <div style={MessageBubbleStyles.dot(dotColor)}></div>}
        <div style={MessageBubbleStyles.name}>{name}</div>
      </div>
      {netDeposit && (
        <div style={MessageBubbleStyles.stats}>
          <div><div style={MessageBubbleStyles.statLabel}>Net Deposit</div><div style={MessageBubbleStyles.statVal('var(--color-ivory-300)')}>{mask(netDeposit)}</div></div>
          <div><div style={MessageBubbleStyles.statLabel}>Today</div><div style={MessageBubbleStyles.statVal(positive ? 'var(--color-success)' : 'var(--color-error)')}>{mask(todayPnl)}</div></div>
          <div><div style={MessageBubbleStyles.statLabel}>Current</div><div style={MessageBubbleStyles.statVal()}>{mask(currentValue)}</div></div>
        </div>
      )}
      {timestamp && <div style={MessageBubbleStyles.timestamp}>{timestamp}</div>}
    </div>
  );
}

Object.assign(window, { MessageBubble });
