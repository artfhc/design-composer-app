// Sidebar — Account Drawer (slide-out left panel)
// Maps to "sidebar/navigation rail" role. Source: account drawer pattern from screenshots.
const SidebarStyles = {
  drawer: { background: 'var(--color-surface)', width: '320px', minHeight: '100vh', borderRight: '1px solid var(--color-border)', padding: '24px 16px', fontFamily: 'var(--font-body)' },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-on-bg)', marginBottom: '24px', letterSpacing: '-0.03em' },
  accountCard: (selected) => ({ background: 'var(--color-surface-variant)', border: selected ? '1.5px solid var(--color-gold-600)' : '1px solid var(--color-border)', borderRadius: '12px', padding: '16px 20px', marginBottom: '8px', cursor: 'pointer' }),
  accountNumber: { fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--color-on-bg)' },
  accountType: { fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-muted)', marginTop: '2px' },
  divider: { borderTop: '1px solid var(--color-border)', margin: '20px 0' },
  privacyRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', marginBottom: '8px' },
  privacyLeft: { display: 'flex', alignItems: 'center', gap: '10px' },
  privacyIcon: { width: '18px', height: '18px', color: 'var(--color-on-surface-muted)', flexShrink: 0 },
  privacyLabel: { fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500, color: 'var(--color-on-bg)' },
  privacyStatus: { fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--color-on-surface-muted)' },
  toggle: (on) => ({ width: '44px', height: '24px', borderRadius: '12px', background: on ? 'var(--color-primary)' : 'var(--color-midnight-400)', position: 'relative', cursor: 'pointer', flexShrink: 0 }),
  toggleKnob: (on) => ({ position: 'absolute', top: '3px', left: on ? '22px' : '3px', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--color-on-bg)', transition: 'left 0.2s' }),
  statusRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' },
  statusDot: { width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-success)', flexShrink: 0 },
  statusLabel: { fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500, color: 'var(--color-on-bg)' },
  keyHint: { fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-on-surface-muted)' },
  btnOutline: { width: '100%', background: 'transparent', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500, padding: '12px', borderRadius: '20px', cursor: 'pointer', marginBottom: '12px' },
  btnLink: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: 'transparent', border: 'none', color: 'var(--color-primary)', fontFamily: 'var(--font-body)', fontSize: '1rem', cursor: 'pointer' },
};

function Sidebar({ isPrivate, onPrivacyToggle }) {
  return (
    <div style={SidebarStyles.drawer}>
      <div style={SidebarStyles.title}>Accounts</div>
      <div style={SidebarStyles.accountCard(true)}>
        <div style={SidebarStyles.accountNumber}>875648905</div>
        <div style={SidebarStyles.accountType}>Individual</div>
      </div>
      <div style={SidebarStyles.divider}></div>
      <div style={SidebarStyles.privacyRow}>
        <div style={SidebarStyles.privacyLeft}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={SidebarStyles.privacyIcon}>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <div>
            <div style={SidebarStyles.privacyLabel}>Privacy Mode</div>
            <div style={SidebarStyles.privacyStatus}>{isPrivate ? 'Values hidden' : 'Values visible'}</div>
          </div>
        </div>
        <div style={SidebarStyles.toggle(isPrivate)} onClick={onPrivacyToggle}>
          <div style={SidebarStyles.toggleKnob(isPrivate)}></div>
        </div>
      </div>
      <div style={SidebarStyles.divider}></div>
      <div style={SidebarStyles.statusRow}>
        <div style={SidebarStyles.statusDot}></div>
        <span style={SidebarStyles.statusLabel}>Connected</span>
      </div>
      <div style={SidebarStyles.keyHint}>Key: 2360...73ba</div>
      <div style={{ marginTop: '16px' }}>
        <button style={SidebarStyles.btnOutline}>Disconnect</button>
        <button style={SidebarStyles.btnLink}>↗ Open Composer</button>
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar });
