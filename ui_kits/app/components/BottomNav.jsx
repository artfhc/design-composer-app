// BottomNav — Source: Dimens.kt (96dp height), DarkColorScheme (surface = Midnight900)
const BottomNavStyles = {
  nav: {
    position: 'fixed', bottom: 0, left: 0, right: 0,
    background: 'var(--color-surface)',
    height: '64px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTop: '1px solid var(--color-border)',
    zIndex: 100,
  },
  item: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: '3px', cursor: 'pointer', padding: '8px 24px',
    fontFamily: 'var(--font-body)',
  },
  icon: { fontSize: '20px', lineHeight: 1 },
  label: { fontSize: '10px', letterSpacing: '0.04em', fontWeight: 500 },
  active: { color: 'var(--color-primary)' },
  inactive: { color: 'var(--color-on-surface-muted)' },
};

const NAV_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'strategy',  label: 'Strategy',  icon: '〜' },
  { id: 'holdings',  label: 'Holdings',  icon: '≡' },
];

function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav style={BottomNavStyles.nav}>
      {NAV_TABS.map(tab => {
        const isActive = tab.id === activeTab;
        const color = isActive ? BottomNavStyles.active : BottomNavStyles.inactive;
        return (
          <div key={tab.id} style={{ ...BottomNavStyles.item, ...color }}
               onClick={() => onTabChange(tab.id)}>
            <span style={BottomNavStyles.icon}>{tab.icon}</span>
            <span style={BottomNavStyles.label}>{tab.label}</span>
          </div>
        );
      })}
    </nav>
  );
}

Object.assign(window, { BottomNav });
